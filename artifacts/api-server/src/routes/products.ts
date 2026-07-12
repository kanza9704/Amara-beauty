import { Router } from "express";
  import { db, productsTable } from "@workspace/db";
  import { eq, ilike, or, and, desc, sql } from "drizzle-orm";

  const router = Router();

  function transformProduct(p: typeof productsTable.$inferSelect) {
    return {
      id: p.slug, name: p.name, brand: p.brand, category: p.category, subcategory: p.subcategory,
      price: Number(p.price), originalPrice: p.originalPrice ? Number(p.originalPrice) : undefined,
      rating: Number(p.rating), reviews: p.reviewsCount, image: p.image, images: p.images,
      isNew: p.isNew, isBestSeller: p.isBestSeller, description: p.description,
      howToUse: p.howToUse, ingredients: p.ingredients, benefits: p.benefits,
      shippingInfo: p.shippingInfo, shades: p.shades, shadeColors: p.shadeColors,
      shadeDescriptions: p.shadeDescriptions, shadeImages: p.shadeImages, tags: p.tags,
      vegan: p.vegan, crueltyFree: p.crueltyFree, hasSPF: p.hasSPF, finish: p.finish,
      coverage: p.coverage, undertone: p.undertone, skinType: p.skinType, skinConcern: p.skinConcern,
      keyIngredients: p.keyIngredients, fragranceFamily: p.fragranceFamily, topNotes: p.topNotes,
      heartNotes: p.heartNotes, baseNotes: p.baseNotes, longevity: p.longevity, sillage: p.sillage,
      occasion: p.occasion, season: p.season, gender: p.gender, sizes: p.sizes,
      stockQty: p.stockQty, inStock: p.stockQty > 0,
    };
  }

  router.get("/", async (req, res) => {
    try {
      const { category, brand, subcategory, search, filter, page = "1", limit = "500", sort } = req.query;
      const conditions: any[] = [eq(productsTable.active, true)];

      if (category && category !== "all") conditions.push(eq(productsTable.category, String(category)));
      if (brand) {
        const brands = Array.isArray(brand) ? brand as string[] : String(brand).split(",");
        if (brands.length === 1) conditions.push(eq(productsTable.brand, brands[0]));
        else conditions.push(or(...brands.map(b => eq(productsTable.brand, b)))!);
      }
      if (subcategory) conditions.push(eq(productsTable.subcategory, String(subcategory)));
      if (search) conditions.push(or(
        ilike(productsTable.name, "%" + search + "%"),
        ilike(productsTable.brand, "%" + search + "%"),
        ilike(productsTable.description, "%" + search + "%")
      )!);
      if (filter === "best-sellers") conditions.push(eq(productsTable.isBestSeller, true));
      else if (filter === "new-arrivals") conditions.push(eq(productsTable.isNew, true));

      const pageNum = Math.max(1, parseInt(String(page), 10));
      const limitNum = Math.min(1000, parseInt(String(limit), 10));
      const offset = (pageNum - 1) * limitNum;
      const where = conditions.length > 1 ? and(...conditions) : conditions[0];

      const [rows, countRows] = await Promise.all([
        db.select().from(productsTable).where(where).limit(limitNum).offset(offset).orderBy(desc(productsTable.isBestSeller)),
        db.select({ count: sql`count(*)` }).from(productsTable).where(where),
      ]);

      const total = parseInt(String(countRows[0]?.count ?? "0"), 10);
      res.json({ products: rows.map(transformProduct), total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) });
    } catch (err) {
      req.log.error(err, "products fetch error");
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  router.get("/:slug", async (req, res) => {
    try {
      const [product] = await db.select().from(productsTable).where(eq(productsTable.slug, req.params.slug));
      if (!product) return void res.status(404).json({ error: "Not found" });
      res.json(transformProduct(product));
    } catch (err) {
      req.log.error(err, "product fetch error");
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  export default router;
  