import { Router } from "express";
  import { db, usersTable } from "@workspace/db";
  import { eq } from "drizzle-orm";
  import { getClerkId } from "../lib/auth";

  const router = Router();

  router.get("/profile", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      if (!clerkId) return void res.status(401).json({ error: "Unauthorized" });
      const [user] = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId));
      res.json({ user: user || null });
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });

  router.post("/sync", async (req, res) => {
    try {
      const clerkId = getClerkId(req);
      if (!clerkId) return void res.status(401).json({ error: "Unauthorized" });
      const { email, name, avatarUrl } = req.body;
      const existing = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId));
      if (existing.length) {
        const [updated] = await db.update(usersTable).set({ email, name, avatarUrl }).where(eq(usersTable.clerkId, clerkId)).returning();
        res.json({ user: updated });
      } else {
        const [created] = await db.insert(usersTable).values({ clerkId, email, name, avatarUrl }).returning();
        res.json({ user: created });
      }
    } catch (err) {
      res.status(500).json({ error: "Failed to sync profile" });
    }
  });

  export default router;
  