import { Router } from "express";
  import { db, wishlistsTable } from "@workspace/db";
  import { eq, and } from "drizzle-orm";
  import { getClerkId } from "../lib/auth";

  const router = Router();

  router.get("/", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      if (!clerkId) return void res.json({ items: [] });
      const items = await db.select().from(wishlistsTable).where(eq(wishlistsTable.clerkId, clerkId));
      res.json({ items });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.post("/", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      if (!clerkId) return void res.status(401).json({ error: "Unauthorized" });
      const { productSlug, productName, productImage, productBrand, productPrice } = req.body;
      const existing = await db.select().from(wishlistsTable).where(
        and(eq(wishlistsTable.clerkId, clerkId), eq(wishlistsTable.productSlug, productSlug))
      );
      if (existing.length) {
        await db.delete(wishlistsTable).where(eq(wishlistsTable.id, existing[0].id));
        res.json({ added: false });
      } else {
        await db.insert(wishlistsTable).values({ clerkId, productSlug, productName, productImage, productBrand, productPrice });
        res.json({ added: true });
      }
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  export default router;
  