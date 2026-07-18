let memoryCart = [];
const CART_KEY = 'sneakhub_cart';

function getCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : memoryCart;
  } catch (e) {
    console.warn("localStorage is not available, using in-memory cart fallback.", e);
    return memoryCart;
  }
}

function saveCart(cart) {
  memoryCart = cart;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.warn("Could not save to localStorage, using in-memory fallback.", e);
  }
  // Dispatch a custom event so other elements on the same page can react instantly
  window.dispatchEvent(new CustomEvent('cart-changed', { detail: cart }));
}

function addToCart({ id, name, brand, image, price, size, color, quantity = 1 }) {
  const cart = getCart();
  // Match items by ID AND selected Size AND selected Color
  const existingItemIndex = cart.findIndex(item => 
    item.id === Number(id) && 
    item.size === Number(size) && 
    item.color === color
  );

  let isMaxLimitReached = false;
  if (existingItemIndex > -1) {
    const combinedQty = cart[existingItemIndex].quantity + Number(quantity);
    if (combinedQty >= 20) {
      cart[existingItemIndex].quantity = 20;
      isMaxLimitReached = true;
    } else {
      cart[existingItemIndex].quantity = combinedQty;
    }
  } else {
    const initialQty = Math.min(20, Number(quantity));
    cart.push({
      id: Number(id),
      name,
      brand,
      image,
      price: Number(price),
      size: Number(size),
      color,
      quantity: initialQty
    });
    if (initialQty === 20) {
      isMaxLimitReached = true;
    }
  }

  saveCart(cart);
  updateNavBadge();
  
  // Visual Toast / Alert feedback
  if (isMaxLimitReached) {
    showToast(`Added ${brand} ${name} (Size ${size}) to Cart (Maximum limit of 20 items reached)!`);
  } else {
    showToast(`Added ${brand} ${name} (Size ${size}) to Cart!`);
  }
}

function removeFromCart(id, size, color) {
  let cart = getCart();
  cart = cart.filter(item => !(item.id === Number(id) && item.size === Number(size) && item.color === color));
  saveCart(cart);
  updateNavBadge();
}

function updateQuantity(id, size, color, newQty) {
  const cart = getCart();
  const item = cart.find(item => item.id === Number(id) && item.size === Number(size) && item.color === color);
  if (item) {
    item.quantity = Math.max(1, Math.min(20, Number(newQty)));
    saveCart(cart);
    updateNavBadge();
  }
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function applyPromo(code, subtotal) {
  if (code.trim().toUpperCase() === 'SNEAK20') {
    return Number((subtotal * 0.20).toFixed(2));
  }
  return 0;
}

function updateNavBadge() {
  const count = getCartCount();
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = count;
    if (count > 0) {
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
}

// Global Toast notification utility
function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-6 left-6 z-100 flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'bg-black text-white px-4 py-3 shadow-lg flex items-center gap-3 border-l-4 border-[#FF2B2B] pointer-events-auto transition-all duration-300 translate-y-10 opacity-0 font-barlow text-sm font-semibold tracking-wide';
  toast.style.borderRadius = '4px';
  toast.innerHTML = `
    <span>${message}</span>
    <button class="text-white/60 hover:text-white ml-2 text-xs" onclick="this.parentElement.remove()">×</button>
  `;

  container.appendChild(toast);
  
  // Trigger transition
  setTimeout(() => {
    toast.classList.remove('translate-y-10', 'opacity-0');
  }, 10);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.classList.add('translate-y-[-10px]', 'opacity-0');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// Initial update on file load
document.addEventListener('DOMContentLoaded', () => {
  updateNavBadge();
  
  // Sticky scroll to top handler
  const scrollBtn = document.getElementById('scroll-to-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
      } else {
        scrollBtn.classList.remove('show');
      }
    });

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

// Sync cart across browser tabs
window.addEventListener('storage', (e) => {
  if (e.key === CART_KEY) {
    updateNavBadge();
  }
});

// Expose utilities to global scope
window.getCart = getCart;
window.saveCart = saveCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.getCartCount = getCartCount;
window.getCartTotal = getCartTotal;
window.applyPromo = applyPromo;
window.updateNavBadge = updateNavBadge;
window.showToast = showToast;

async function startStripeCheckout(btnId) {
  const cart = getCart();
  if (cart.length === 0) {
    showToast("Your cart is empty! Add items before checking out.");
    return;
  }

  const btn = btnId ? document.getElementById(btnId) : null;
  const originalText = btn ? btn.textContent : "PROCEED TO CHECKOUT";

  if (btn) {
    btn.disabled = true;
    btn.textContent = "SECURING CHECKOUT...";
    btn.style.opacity = "0.75";
    btn.style.cursor = "not-allowed";
  }

  try {
    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ items: cart })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({ error: "Unknown server error" }));
      throw new Error(errData.error || "Failed to initiate Stripe Checkout session.");
    }

    const data = await response.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      throw new Error("Stripe checkout URL not returned from server.");
    }
  } catch (error) {
    console.error("Stripe Checkout Redirection Error:", error);
    showToast(`Error: ${error.message}`);
    if (btn) {
      btn.disabled = false;
      btn.textContent = originalText;
      btn.style.opacity = "";
      btn.style.cursor = "";
    }
  }
}

window.startStripeCheckout = startStripeCheckout;
