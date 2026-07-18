const products = [
  { 
    id: 1, 
    name: "Air Max 270", 
    brand: "Nike", 
    category: "Running", 
    price: 129, 
    oldPrice: 159, 
    sizes: [40, 41, 42, 43, 44], 
    colors: ["Black-White", "White", "Black"], 
    rating: 4.8, 
    reviews: 124, 
    badge: "Hot", 
    image: "https://images.stockx.com/images/Nike-Air-Max-270-Black-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Black-White": "https://images.stockx.com/images/Nike-Air-Max-270-Black-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "White": "https://images.stockx.com/images/Nike-Air-Max-270-Triple-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Black": "https://images.stockx.com/images/Nike-Air-Max-270-Triple-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 2, 
    name: "Samba OG", 
    brand: "Adidas", 
    category: "Lifestyle", 
    price: 100, 
    oldPrice: null, 
    sizes: [39, 40, 41, 42, 43], 
    colors: ["Black-White"], 
    rating: 4.9, 
    reviews: 189, 
    badge: "New", 
    image: "https://images.stockx.com/images/adidas-Samba-Leather-Black-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Black-White": "https://images.stockx.com/images/adidas-Samba-Leather-Black-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 3, 
    name: "Jordan 1 Retro High", 
    brand: "Jordan", 
    category: "Basketball", 
    price: 199, 
    oldPrice: 220, 
    sizes: [41, 42, 43, 44, 45], 
    colors: ["Red-White", "Blue", "Grey"], 
    rating: 5.0, 
    reviews: 210, 
    badge: "Sale", 
    image: "https://images.stockx.com/images/Air-Jordan-1-Retro-High-OG-Heritage-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Red-White": "https://images.stockx.com/images/Air-Jordan-1-Retro-High-OG-Heritage-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Blue": "https://images.stockx.com/images/Air-Jordan-1-Retro-High-OG-Dark-Marina-Blue-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Grey": "https://images.stockx.com/images/Air-Jordan-1-Retro-High-OG-Stealth-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 4, 
    name: "New Balance 574", 
    brand: "New Balance", 
    category: "Lifestyle", 
    price: 89, 
    oldPrice: null, 
    sizes: [38, 39, 40, 41, 42], 
    colors: ["Navy", "Grey"], 
    rating: 4.6, 
    reviews: 67, 
    badge: null, 
    image: "https://images.stockx.com/images/New-Balance-574-Classic-Navy-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Navy": "https://images.stockx.com/images/New-Balance-574-Classic-Navy-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Grey": "https://images.stockx.com/images/New-Balance-574-Classic-Grey-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 5, 
    name: "RS-X Toys", 
    brand: "Puma", 
    category: "Lifestyle", 
    price: 110, 
    oldPrice: 130, 
    sizes: [39, 40, 41, 42, 43, 44], 
    colors: ["Black-Blue-Red"], 
    rating: 4.5, 
    reviews: 45, 
    badge: "Sale", 
    image: "https://images.stockx.com/images/Puma-RS-X-Toys-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Black-Blue-Red": "https://images.stockx.com/images/Puma-RS-X-Toys-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 6, 
    name: "Chuck 70 Hi", 
    brand: "Converse", 
    category: "Lifestyle", 
    price: 75, 
    oldPrice: null, 
    sizes: [36, 37, 38, 39, 40, 41, 42], 
    colors: ["Black", "Parchment"], 
    rating: 4.7, 
    reviews: 156, 
    badge: null, 
    image: "https://images.stockx.com/images/Converse-Chuck-Taylor-All-Star-70s-Hi-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Black": "https://images.stockx.com/images/Converse-Chuck-Taylor-All-Star-70s-Hi-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Parchment": "https://images.stockx.com/images/Converse-Chuck-Taylor-All-Star-70s-Hi-Parchment-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 7, 
    name: "Old Skool", 
    brand: "Vans", 
    category: "Skate", 
    price: 65, 
    oldPrice: null, 
    sizes: [37, 38, 39, 40, 41, 42, 43], 
    colors: ["Black", "Navy"], 
    rating: 4.8, 
    reviews: 201, 
    badge: null, 
    image: "https://images.stockx.com/images/Vans-Old-Skool-Black-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Black": "https://images.stockx.com/images/Vans-Old-Skool-Black-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Navy": "https://images.stockx.com/images/Vans-Old-Skool-Navy-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 8, 
    name: "Classic Leather", 
    brand: "Reebok", 
    category: "Lifestyle", 
    price: 79, 
    oldPrice: 95, 
    sizes: [39, 40, 41, 42, 43], 
    colors: ["White", "Black"], 
    rating: 4.4, 
    reviews: 33, 
    badge: "Sale", 
    image: "https://images.stockx.com/images/Reebok-Classic-Leather-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "White": "https://images.stockx.com/images/Reebok-Classic-Leather-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Black": "https://images.stockx.com/images/Reebok-Classic-Leather-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 9, 
    name: "Air Force 1 '07", 
    brand: "Nike", 
    category: "Lifestyle", 
    price: 115, 
    oldPrice: null, 
    sizes: [40, 41, 42, 43, 44, 45], 
    colors: ["White-Black"], 
    rating: 4.9, 
    reviews: 312, 
    badge: "Hot", 
    image: "https://images.stockx.com/images/Nike-Air-Force-1-Low-07-White-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "White-Black": "https://images.stockx.com/images/Nike-Air-Force-1-Low-07-White-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 10, 
    name: "Stan Smith Lux", 
    brand: "Adidas", 
    category: "Lifestyle", 
    price: 120, 
    oldPrice: null, 
    sizes: [38, 39, 40, 41, 42], 
    colors: ["Collegiate Green", "Core Black"], 
    rating: 4.7, 
    reviews: 98, 
    badge: null, 
    image: "https://images.stockx.com/images/adidas-Stan-Smith-White-Collegiate-Green-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Collegiate Green": "https://images.stockx.com/images/adidas-Stan-Smith-White-Collegiate-Green-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Core Black": "https://images.stockx.com/images/adidas-Stan-Smith-Core-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 11, 
    name: "Air Jordan 4 Retro", 
    brand: "Jordan", 
    category: "Basketball", 
    price: 210, 
    oldPrice: 240, 
    sizes: [40, 41, 42, 43, 44], 
    colors: ["Military Black", "Bred Reimagined"], 
    rating: 4.9, 
    reviews: 350, 
    badge: "Hot", 
    image: "https://images.stockx.com/images/Air-Jordan-4-Retro-Military-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Military Black": "https://images.stockx.com/images/Air-Jordan-4-Retro-Military-Black-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
      "Bred Reimagined": "https://images.stockx.com/images/Air-Jordan-4-Retro-Bred-Reimagined-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  },
  { 
    id: 12, 
    name: "Air Max 90", 
    brand: "Nike", 
    category: "Running", 
    price: 130, 
    oldPrice: null, 
    sizes: [39, 40, 41, 42, 43, 44], 
    colors: ["Triple White"], 
    rating: 4.8, 
    reviews: 140, 
    badge: "New", 
    image: "https://images.stockx.com/images/Nike-Air-Max-90-Triple-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color",
    images: {
      "Triple White": "https://images.stockx.com/images/Nike-Air-Max-90-Triple-White-Product.jpg?fit=fill&bg=FFFFFF&h=700&auto=format,compress&q=90&dpr=2&trim=color"
    }
  }
];

// Ensure availability in both global scope and module contexts
window.products = products;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}
