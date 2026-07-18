import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import Stripe from "stripe";

// Load environment variables
dotenv.config();

const PORT = 3000;

// Lazy initialization of Stripe to prevent startup crash if STRIPE_SECRET_KEY is missing
let stripeClient: Stripe | null = null;
function getStripe(): Stripe {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY environment variable is required but missing.");
    }
    stripeClient = new Stripe(key, {
      apiVersion: "2025-01-27.acacia" as any, // Use compatible or latest API version
    });
  }
  return stripeClient;
}

async function startServer() {
  const app = express();

  // Enable CORS
  app.use(cors());

  // JSON Body Parser
  app.use(express.json());

  // Endpoint: Create Stripe Checkout Session
  app.post("/api/create-checkout-session", async (req, res) => {
    try {
      const { items } = req.body;
      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Cart items are required in req.body.items" });
      }

      // Lazy load Stripe
      const stripe = getStripe();

      // Convert items to Stripe line items
      const line_items = items.map((item: any) => {
        const cents = Math.round((Number(item.price) || 0) * 100);
        const name = item.name || "Sneaker Silhouette";
        const quantity = Math.max(1, Math.min(20, Number(item.quantity) || 1));
        
        // Include product attributes in the description or name for clear visibility
        const details: string[] = [];
        if (item.brand) details.push(`Brand: ${item.brand}`);
        if (item.size) details.push(`Size: ${item.size}`);
        if (item.color) details.push(`Color: ${item.color}`);
        
        const description = details.length > 0 ? details.join(" | ") : undefined;

        const lineItem: any = {
          price_data: {
            currency: "usd",
            product_data: {
              name: name,
            },
            unit_amount: cents,
          },
          quantity: quantity,
        };

        if (description && lineItem.price_data.product_data) {
          lineItem.price_data.product_data.description = description;
        }

        // Add item image if present
        if (item.image && lineItem.price_data.product_data) {
          lineItem.price_data.product_data.images = [item.image];
        }

        return lineItem;
      });

      // Get origin APP_URL for redirections
      const origin = process.env.APP_URL || `http://localhost:${PORT}`;

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: line_items,
        mode: "payment",
        success_url: `${origin}/success.html`,
        cancel_url: `${origin}/cart.html`,
      });

      return res.json({ id: session.id, url: session.url });
    } catch (err: any) {
      console.error("Stripe Session Creation Error:", err.message);
      return res.status(500).json({ error: err.message });
    }
  });

  // Serve static assets and templates
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    // Rewrite clean URLs like /product to /product.html so Vite can resolve them
    app.use((req, res, next) => {
      const cleanPath = req.path;
      if (cleanPath === "/" || cleanPath.includes(".")) {
        return next();
      }
      
      const pages = ["catalog", "product", "cart", "checkout", "about", "success", "cancel"];
      const pageName = cleanPath.slice(1); // remove leading slash
      if (pages.includes(pageName)) {
        req.url = `${cleanPath}.html` + (req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "");
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));

    // Express routing for production static files
    app.get("/catalog", (req, res) => res.sendFile(path.join(distPath, "catalog.html")));
    app.get("/product", (req, res) => res.sendFile(path.join(distPath, "product.html")));
    app.get("/cart", (req, res) => res.sendFile(path.join(distPath, "cart.html")));
    app.get("/checkout", (req, res) => res.sendFile(path.join(distPath, "checkout.html")));
    app.get("/about", (req, res) => res.sendFile(path.join(distPath, "about.html")));
    app.get("/success", (req, res) => res.sendFile(path.join(distPath, "success.html")));
    app.get("/cancel", (req, res) => res.sendFile(path.join(distPath, "cancel.html")));

    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SNEAKHUB] Full-Stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
