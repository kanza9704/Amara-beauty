import { Router } from "express";
  import { db, ordersTable, orderItemsTable } from "@workspace/db";
  import { eq, desc } from "drizzle-orm";
  import { getClerkId } from "../lib/auth";

  const router = Router();

  function genOrderNumber() {
    return "AB" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  }

  router.post("/", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      const { items, subtotal, discount, shipping, total, couponCode, shippingName, shippingPhone,
        shippingEmail, shippingCity, shippingAddress, paymentMethod, notes } = req.body;

      if (!items?.length || !total) return void res.status(400).json({ error: "Invalid order" });

      const [order] = await db.insert(ordersTable).values({
        orderNumber: genOrderNumber(), clerkId: clerkId || null,
        subtotal: String(subtotal), discount: String(discount || 0), shipping: String(shipping || 0),
        total: String(total), shippingName, shippingPhone, shippingEmail, shippingCity, shippingAddress,
        paymentMethod: paymentMethod || "cod", couponCode: couponCode || null, notes: notes || null,
      }).returning();

      await db.insert(orderItemsTable).values(
        items.map((it: any) => ({
          orderId: order.id, productSlug: it.id || it.slug, productName: it.name,
          productBrand: it.brand, productImage: it.image,
          price: String(it.price), quantity: it.quantity, shade: it.selectedShade || null,
        }))
      );

      res.status(201).json({ order, orderNumber: order.orderNumber });
    } catch (err) {
      req.log.error(err, "order create error");
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  router.get("/", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      if (!clerkId) return void res.status(401).json({ error: "Unauthorized" });
      const orders = await db.select().from(ordersTable).where(eq(ordersTable.clerkId, clerkId)).orderBy(desc(ordersTable.createdAt));
      res.json({ orders });
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  router.get("/:orderNumber", async (req, res) => {
    try {
      const [order] = await db.select().from(ordersTable).where(eq(ordersTable.orderNumber, req.params.orderNumber));
      if (!order) return void res.status(404).json({ error: "Not found" });
      const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, order.id));
      res.json({ order, items });
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  export default router;
  