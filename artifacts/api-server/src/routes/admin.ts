import { Router } from "express";
  import { db, pool } from "@workspace/db";
  import { productsTable, ordersTable, orderItemsTable, usersTable, reviewsTable, couponsTable } from "@workspace/db";
  import { eq, desc, sql, ilike, or } from "drizzle-orm";

  const router = Router();

  // Setup endpoint — creates all DB tables
  router.post("/setup", async (req, res) => {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY, clerk_id TEXT UNIQUE NOT NULL, email TEXT NOT NULL,
          name TEXT, role TEXT NOT NULL DEFAULT 'customer', avatar_url TEXT, phone TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS products (
          id SERIAL PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, brand TEXT NOT NULL,
          category TEXT NOT NULL, subcategory TEXT NOT NULL, price NUMERIC(10,2) NOT NULL,
          original_price NUMERIC(10,2), rating NUMERIC(3,2) NOT NULL DEFAULT 0, reviews_count INT NOT NULL DEFAULT 0,
          image TEXT, images TEXT[], description TEXT, how_to_use TEXT, ingredients TEXT,
          benefits TEXT[], shipping_info TEXT, shades TEXT[], shade_colors JSONB, shade_descriptions JSONB,
          shade_images JSONB, tags TEXT[], is_new BOOLEAN NOT NULL DEFAULT false,
          is_best_seller BOOLEAN NOT NULL DEFAULT false, vegan BOOLEAN NOT NULL DEFAULT false,
          cruelty_free BOOLEAN NOT NULL DEFAULT false, has_spf BOOLEAN NOT NULL DEFAULT false,
          finish TEXT, coverage TEXT, undertone TEXT, skin_type TEXT[], skin_concern TEXT[],
          key_ingredients TEXT[], fragrance_family TEXT, top_notes TEXT[], heart_notes TEXT[],
          base_notes TEXT[], longevity TEXT, sillage TEXT, occasion TEXT[], season TEXT[],
          gender TEXT, sizes JSONB, stock_qty INT NOT NULL DEFAULT 100, active BOOLEAN NOT NULL DEFAULT true,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS orders (
          id SERIAL PRIMARY KEY, order_number TEXT UNIQUE NOT NULL, clerk_id TEXT,
          status TEXT NOT NULL DEFAULT 'pending', subtotal NUMERIC(10,2) NOT NULL,
          discount NUMERIC(10,2) NOT NULL DEFAULT 0, shipping NUMERIC(10,2) NOT NULL DEFAULT 0,
          total NUMERIC(10,2) NOT NULL, shipping_name TEXT, shipping_phone TEXT, shipping_email TEXT,
          shipping_city TEXT, shipping_address TEXT, payment_method TEXT,
          payment_status TEXT NOT NULL DEFAULT 'pending', coupon_code TEXT, notes TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS order_items (
          id SERIAL PRIMARY KEY, order_id INT NOT NULL REFERENCES orders(id), product_slug TEXT,
          product_name TEXT NOT NULL, product_brand TEXT, product_image TEXT,
          price NUMERIC(10,2) NOT NULL, quantity INT NOT NULL, shade TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS carts (
          id SERIAL PRIMARY KEY, clerk_id TEXT, session_id TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS cart_items (
          id SERIAL PRIMARY KEY, cart_id INT NOT NULL REFERENCES carts(id),
          product_slug TEXT NOT NULL, product_name TEXT NOT NULL, product_image TEXT,
          price NUMERIC(10,2) NOT NULL, quantity INT NOT NULL DEFAULT 1, shade TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS wishlists (
          id SERIAL PRIMARY KEY, clerk_id TEXT NOT NULL, product_slug TEXT NOT NULL,
          product_name TEXT, product_image TEXT, product_brand TEXT, product_price TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS reviews (
          id SERIAL PRIMARY KEY, product_slug TEXT NOT NULL, clerk_id TEXT, author_name TEXT,
          rating INT NOT NULL, title TEXT, body TEXT NOT NULL, verified BOOLEAN NOT NULL DEFAULT false,
          approved BOOLEAN NOT NULL DEFAULT false, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS coupons (
          id SERIAL PRIMARY KEY, code TEXT UNIQUE NOT NULL, type TEXT NOT NULL DEFAULT 'percentage',
          value NUMERIC(10,2) NOT NULL, min_order NUMERIC(10,2) NOT NULL DEFAULT 0,
          max_uses INT, uses_count INT NOT NULL DEFAULT 0, expires_at TIMESTAMPTZ,
          active BOOLEAN NOT NULL DEFAULT true, description TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
        INSERT INTO coupons (code, type, value, description) VALUES
          ('AMARA10','percentage',10,'10% off'),
          ('BEAUTY15','percentage',15,'15% off'),
          ('WELCOME20','percentage',20,'20% welcome discount')
        ON CONFLICT (code) DO NOTHING;
      `);
      const { rows } = await pool.query("SELECT table_name FROM information_schema.tables WHERE table_schema='public' ORDER BY table_name");
      res.json({ ok: true, tables: rows.map((r: any) => r.table_name) });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Dashboard stats
  router.get("/dashboard", async (req, res) => {
    try {
      const [productCount] = await db.select({ count: sql<string>`count(*)` }).from(productsTable);
      const [orderCount] = await db.select({ count: sql<string>`count(*)` }).from(ordersTable);
      const [userCount] = await db.select({ count: sql<string>`count(*)` }).from(usersTable);
      const [revenue] = await db.select({ total: sql<string>`coalesce(sum(total),0)` }).from(ordersTable).where(eq(ordersTable.paymentStatus, "paid"));
      const [pendingReviews] = await db.select({ count: sql<string>`count(*)` }).from(reviewsTable).where(eq(reviewsTable.approved, false));
      const recentOrders = await db.select().from(ordersTable).orderBy(desc(ordersTable.createdAt)).limit(10);
      const lowStock = await db.select().from(productsTable).where(sql`stock_qty < 10`).limit(10);
      res.json({
        productCount: parseInt(productCount.count), orderCount: parseInt(orderCount.count),
        userCount: parseInt(userCount.count), revenue: parseFloat(revenue.total),
        pendingReviews: parseInt(pendingReviews.count), recentOrders, lowStock,
      });
    } catch (err: any) { res.status(500).json({ error: err.message }); }
  });

  router.get("/products", async (req, res) => {
    try {
      const { search, page = "1", limit = "50" } = req.query;
      const pageNum = parseInt(String(page)); const limitNum = parseInt(String(limit));
      const where = search ? or(ilike(productsTable.name, "%" + search + "%"), ilike(productsTable.brand, "%" + search + "%")) : undefined;
      const [rows, countRows] = await Promise.all([
        db.select().from(productsTable).where(where).limit(limitNum).offset((pageNum - 1) * limitNum).orderBy(desc(productsTable.createdAt)),
        db.select({ count: sql<string>`count(*)` }).from(productsTable).where(where),
      ]);
      res.json({ products: rows, total: parseInt(countRows[0].count), page: pageNum, limit: limitNum });
    } catch (err: any) { res.status(500).json({ error: err.message }); }
  });

  router.post("/products", async (req, res) => {
    try {
      const data = req.body;
      if (!data.slug || !data.name) return void res.status(400).json({ error: "slug and name required" });
      const [product] = await db.insert(productsTable).values({ ...data, price: String(data.price), rating: String(data.rating || 0) }).returning();
      res.status(201).json({ product });
    } catch (err: any) { res.status(500).json({ error: err.message }); }
  });

  router.put("/products/:id", async (req, res) => {
    try {
      const data = { ...req.body };
      if (data.price) data.price = String(data.price);
      const [product] = await db.update(productsTable).set({ ...data, updatedAt: new Date() }).where(eq(productsTable.id, parseInt(req.params.id))).returning();
      res.json({ product });
    } catch (err: any) { res.status(500).json({ error: err.message }); }
  });

  router.delete("/products/:id", async (req, res) => {
    try {
      await db.update(productsTable).set({ active: false }).where(eq(productsTable.id, parseInt(req.params.id)));
      res.json({ ok: true });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.get("/orders", async (req, res) => {
    try {
      const { page = "1", limit = "50", status } = req.query;
      const pageNum = parseInt(String(page)); const limitNum = parseInt(String(limit));
      const where = status ? eq(ordersTable.status, String(status)) : undefined;
      const [orders, countRows] = await Promise.all([
        db.select().from(ordersTable).where(where).orderBy(desc(ordersTable.createdAt)).limit(limitNum).offset((pageNum - 1) * limitNum),
        db.select({ count: sql<string>`count(*)` }).from(ordersTable).where(where),
      ]);
      res.json({ orders, total: parseInt(countRows[0].count) });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.patch("/orders/:id", async (req, res) => {
    try {
      const updates: Record<string, string> = {};
      if (req.body.status) updates.status = req.body.status;
      if (req.body.paymentStatus) updates.paymentStatus = req.body.paymentStatus;
      const [order] = await db.update(ordersTable).set(updates).where(eq(ordersTable.id, parseInt(req.params.id))).returning();
      res.json({ order });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.get("/customers", async (req, res) => {
    try {
      const users = await db.select().from(usersTable).orderBy(desc(usersTable.createdAt));
      res.json({ users });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.get("/reviews", async (req, res) => {
    try {
      const { approved } = req.query;
      const where = approved !== undefined ? eq(reviewsTable.approved, approved === "true") : undefined;
      const reviews = await db.select().from(reviewsTable).where(where).orderBy(desc(reviewsTable.createdAt));
      res.json({ reviews });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.patch("/reviews/:id", async (req, res) => {
    try {
      await db.update(reviewsTable).set({ approved: req.body.approved }).where(eq(reviewsTable.id, parseInt(req.params.id)));
      res.json({ ok: true });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.get("/coupons", async (req, res) => {
    try {
      const coupons = await db.select().from(couponsTable).orderBy(desc(couponsTable.createdAt));
      res.json({ coupons });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  router.post("/coupons", async (req, res) => {
    try {
      const data = req.body;
      const [coupon] = await db.insert(couponsTable).values({
        ...data, value: String(data.value), minOrder: String(data.minOrder || 0), code: data.code.toUpperCase()
      }).returning();
      res.status(201).json({ coupon });
    } catch (err: any) { res.status(500).json({ error: err.message }); }
  });

  router.put("/coupons/:id", async (req, res) => {
    try {
      const data = { ...req.body };
      if (data.value) data.value = String(data.value);
      const [coupon] = await db.update(couponsTable).set(data).where(eq(couponsTable.id, parseInt(req.params.id))).returning();
      res.json({ coupon });
    } catch (err: any) { res.status(500).json({ error: err.message }); }
  });

  router.delete("/coupons/:id", async (req, res) => {
    try {
      await db.delete(couponsTable).where(eq(couponsTable.id, parseInt(req.params.id)));
      res.json({ ok: true });
    } catch { res.status(500).json({ error: "Failed" }); }
  });

  export default router;
  