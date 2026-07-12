import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
  import { createInsertSchema } from "drizzle-zod";
  import { z } from "zod/v4";

  export const wishlistsTable = pgTable("wishlists", {
    id: serial("id").primaryKey(),
    clerkId: text("clerk_id").notNull(),
    productSlug: text("product_slug").notNull(),
    productName: text("product_name"),
    productImage: text("product_image"),
    productBrand: text("product_brand"),
    productPrice: text("product_price"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  });

  export const insertWishlistSchema = createInsertSchema(wishlistsTable).omit({ id: true, createdAt: true });
  export type InsertWishlist = z.infer<typeof insertWishlistSchema>;
  export type Wishlist = typeof wishlistsTable.$inferSelect;
  