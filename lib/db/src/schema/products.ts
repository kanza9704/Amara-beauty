import { pgTable, text, serial, timestamp, numeric, boolean, integer, jsonb } from "drizzle-orm/pg-core";
  import { createInsertSchema } from "drizzle-zod";
  import { z } from "zod/v4";

  export const productsTable = pgTable("products", {
    id: serial("id").primaryKey(),
    slug: text("slug").unique().notNull(),
    name: text("name").notNull(),
    brand: text("brand").notNull(),
    category: text("category").notNull(),
    subcategory: text("subcategory").notNull(),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    originalPrice: numeric("original_price", { precision: 10, scale: 2 }),
    rating: numeric("rating", { precision: 3, scale: 2 }).notNull().default("0"),
    reviewsCount: integer("reviews_count").notNull().default(0),
    image: text("image"),
    images: text("images").array(),
    description: text("description"),
    howToUse: text("how_to_use"),
    ingredients: text("ingredients"),
    benefits: text("benefits").array(),
    shippingInfo: text("shipping_info"),
    shades: text("shades").array(),
    shadeColors: jsonb("shade_colors"),
    shadeDescriptions: jsonb("shade_descriptions"),
    shadeImages: jsonb("shade_images"),
    tags: text("tags").array(),
    isNew: boolean("is_new").notNull().default(false),
    isBestSeller: boolean("is_best_seller").notNull().default(false),
    vegan: boolean("vegan").notNull().default(false),
    crueltyFree: boolean("cruelty_free").notNull().default(false),
    hasSPF: boolean("has_spf").notNull().default(false),
    finish: text("finish"),
    coverage: text("coverage"),
    undertone: text("undertone"),
    skinType: text("skin_type").array(),
    skinConcern: text("skin_concern").array(),
    keyIngredients: text("key_ingredients").array(),
    fragranceFamily: text("fragrance_family"),
    topNotes: text("top_notes").array(),
    heartNotes: text("heart_notes").array(),
    baseNotes: text("base_notes").array(),
    longevity: text("longevity"),
    sillage: text("sillage"),
    occasion: text("occasion").array(),
    season: text("season").array(),
    gender: text("gender"),
    sizes: jsonb("sizes"),
    stockQty: integer("stock_qty").notNull().default(100),
    active: boolean("active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
  });

  export const insertProductSchema = createInsertSchema(productsTable).omit({ id: true, createdAt: true, updatedAt: true });
  export type InsertProduct = z.infer<typeof insertProductSchema>;
  export type DbProduct = typeof productsTable.$inferSelect;
  