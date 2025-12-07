import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { checkoutFormSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Get all products
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  // Get single product by ID
  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  // Create order with server-side price validation
  app.post("/api/orders", async (req, res) => {
    try {
      const orderSchema = z.object({
        customer: checkoutFormSchema,
        items: z.array(
          z.object({
            product: z.object({
              id: z.string(),
              name: z.string(),
              price: z.number(),
              description: z.string(),
              image: z.string(),
              category: z.string(),
            }),
            quantity: z.number().min(1),
          })
        ),
        subtotal: z.number(),
        shipping: z.number(),
        tax: z.number(),
        total: z.number(),
        paymentId: z.string().optional(),
      });

      const validatedData = orderSchema.parse(req.body);

      // Server-side price validation - recalculate from trusted product data
      const serverProducts = await storage.getProducts();
      let serverSubtotal = 0;
      const validatedItems = [];

      for (const item of validatedData.items) {
        const serverProduct = serverProducts.find(p => p.id === item.product.id);
        if (!serverProduct) {
          return res.status(400).json({ error: `Product not found: ${item.product.id}` });
        }
        // Use server-side price, not client-provided price
        serverSubtotal += serverProduct.price * item.quantity;
        validatedItems.push({
          product: serverProduct,
          quantity: item.quantity,
        });
      }

      // Recalculate shipping and tax using server-side values
      const serverShipping = serverSubtotal >= 50 ? 0 : 5.99;
      const serverTax = serverSubtotal * 0.08;
      const serverTotal = serverSubtotal + serverShipping + serverTax;

      // Verify client totals match server calculations (allow small rounding difference)
      const totalDiff = Math.abs(serverTotal - validatedData.total);
      if (totalDiff > 0.02) {
        return res.status(400).json({ 
          error: "Price validation failed. Please refresh and try again.",
          details: { expected: serverTotal, received: validatedData.total }
        });
      }

      const order = await storage.createOrder({
        customerName: validatedData.customer.name,
        email: validatedData.customer.email,
        address: validatedData.customer.address,
        items: validatedItems,
        subtotal: serverSubtotal,
        shipping: serverShipping,
        tax: serverTax,
        total: serverTotal,
        paymentId: validatedData.paymentId,
        status: "paid",
      });

      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  // Get order by ID
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  return httpServer;
}
