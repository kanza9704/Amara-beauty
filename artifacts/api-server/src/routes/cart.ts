import { Router } from "express";
  import { db, cartsTable, cartItemsTable } from "@workspace/db";
  import { eq, and } from "drizzle-orm";
  import { getClerkId } from "../lib/auth";

  const router = Router();

  async function getOrCreateCart(clerkId: string | null, sessionId: string) {
    const where = clerkId ? eq(cartsTable.clerkId, clerkId) : eq(cartsTable.sessionId, sessionId);
    const existing = await db.select().from(cartsTable).where(where);
    if (existing.length) return existing[0];
    const [cart] = await db.insert(cartsTable).values({ clerkId, sessionId }).returning();
    return cart;
  }

  router.get("/", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      const sessionId = req.headers["x-session-id"] as string || "guest-" + Date.now();
      const cart = await getOrCreateCart(clerkId || null, sessionId);
      const items = await db.select().from(cartItemsTable).where(eq(cartItemsTable.cartId, cart.id));
      res.json({ cart, items });
    } catch (err) { res.status(500).json({ error: "Failed to fetch cart" }); }
  });

  router.post("/", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      const sessionId = req.headers["x-session-id"] as string || "guest";
      const { productSlug, productName, productImage, price, quantity = 1, shade } = req.body;
      if (!productSlug || !productName) return void res.status(400).json({ error: "Missing fields" });
      const cart = await getOrCreateCart(clerkId || null, sessionId);
      const existing = await db.select().from(cartItemsTable).where(
        and(eq(cartItemsTable.cartId, cart.id), eq(cartItemsTable.productSlug, productSlug))
      );
      if (existing.length) {
        await db.update(cartItemsTable).set({ quantity: existing[0].quantity + quantity }).where(eq(cartItemsTable.id, existing[0].id));
      } else {
        await db.insert(cartItemsTable).values({ cartId: cart.id, productSlug, productName, productImage, price: String(price), quantity, shade });
      }
      const items = await db.select().from(cartItemsTable).where(eq(cartItemsTable.cartId, cart.id));
      res.json({ items });
    } catch (err) { res.status(500).json({ error: "Failed to add to cart" }); }
  });

  router.patch("/:id", async (req, res) => {
    try {
      const { quantity } = req.body;
      if (quantity < 1) await db.delete(cartItemsTable).where(eq(cartItemsTable.id, parseInt(req.params.id)));
      else await db.update(cartItemsTable).set({ quantity }).where(eq(cartItemsTable.id, parseInt(req.params.id)));
      res.json({ ok: true });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.delete("/:id", async (req, res) => {
    try {
      await db.delete(cartItemsTable).where(eq(cartItemsTable.id, parseInt(req.params.id)));
      res.json({ ok: true });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  export default router;
  