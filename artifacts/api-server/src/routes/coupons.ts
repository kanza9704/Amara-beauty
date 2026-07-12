import { Router } from "express";
  import { db, couponsTable } from "@workspace/db";
  import { eq } from "drizzle-orm";

  const router = Router();

  router.post("/validate", async (req, res) => {
    try {
      const { code, subtotal } = req.body;
      if (!code) return void res.status(400).json({ error: "Code required" });
      const [coupon] = await db.select().from(couponsTable).where(eq(couponsTable.code, code.toUpperCase()));
      if (!coupon || !coupon.active) return void res.status(404).json({ error: "Invalid code" });
      if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) return void res.status(400).json({ error: "Expired" });
      if (coupon.maxUses && coupon.usesCount >= coupon.maxUses) return void res.status(400).json({ error: "Limit reached" });
      if (Number(coupon.minOrder) > 0 && Number(subtotal) < Number(coupon.minOrder)) return void res.status(400).json({ error: "Min order $" + coupon.minOrder });
      const discount = coupon.type === "percentage" ? (Number(subtotal) * Number(coupon.value)) / 100 : Number(coupon.value);
      res.json({ valid: true, discount: Math.round(discount * 100) / 100, coupon });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  export default router;
  