import { pgTable, text, serial, timestamp, integer, numeric } from "drizzle-orm/pg-core";
  import { createInsertSchema } from "drizzle-zod";
  import { z } from "zod/v4";

  export const cartsTable = pgTable("carts", {
    id: serial("id").primaryKey(),
    clerkId: text("clerk_id"),
    sessionId: text("session_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
  });

  export const cartItemsTable = pgTable("cart_items", {
    id: serial("id").primaryKey(),
    cartId: integer("cart_id").notNull().references(() => cartsTable.id),
    productSlug: text("product_slug").notNull(),
    productName: text("product_name").notNull(),
    productImage: text("product_image"),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    quantity: integer("quantity").notNull().default(1),
    shade: text("shade"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  });

  export const insertCartSchema = createInsertSchema(cartsTable).omit({ id: true, createdAt: true, updatedAt: true });
  export const insertCartItemSchema = createInsertSchema(cartItemsTable).omit({ id: true, createdAt: true });
  export type InsertCart = z.infer<typeof insertCartSchema>;
  export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
  export type Cart = typeof cartsTable.$inferSelect;
  export type CartItem = typeof cartItemsTable.$inferSelect;
  