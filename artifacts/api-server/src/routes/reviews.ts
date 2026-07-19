import { Router } from "express";
  import { db, reviewsTable } from "@workspace/db";
  import { eq, desc } from "drizzle-orm";
  import { getClerkId } from "../lib/auth";

  const router = Router();

  router.get("/:slug", async (req, res) => {
    try {
      const reviews = await db.select().from(reviewsTable)
        .where(eq(reviewsTable.productSlug, req.params.slug))
        .where(eq(reviewsTable.approved, true))
        .orderBy(desc(reviewsTable.createdAt));
      res.json({ reviews });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.post("/", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      const { productSlug, rating, title, body, authorName } = req.body;
      if (!productSlug || !rating || !body) return void res.status(400).json({ error: "Missing fields" });
      const [review] = await db.insert(reviewsTable).values({
        productSlug, clerkId: clerkId || null,
        authorName: authorName || "Anonymous",
        rating: parseInt(rating), title, body,
        approved: true,
      }).returning();
      res.status(201).json({ review });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  export default router;
  