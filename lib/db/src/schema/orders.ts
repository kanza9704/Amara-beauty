import { pgTable, text, serial, timestamp, numeric, integer } from "drizzle-orm/pg-core";
  import { createInsertSchema } from "drizzle-zod";
  import { z } from "zod/v4";

  export const ordersTable = pgTable("orders", {
    id: serial("id").primaryKey(),
    orderNumber: text("order_number").unique().notNull(),
    clerkId: text("clerk_id"),
    status: text("status").notNull().default("pending"),
    subtotal: numeric("subtotal", { precision: 10, scale: 2 }).notNull(),
    discount: numeric("discount", { precision: 10, scale: 2 }).notNull().default("0"),
    shipping: numeric("shipping", { precision: 10, scale: 2 }).notNull().default("0"),
    total: numeric("total", { precision: 10, scale: 2 }).notNull(),
    shippingName: text("shipping_name"),
    shippingPhone: text("shipping_phone"),
    shippingEmail: text("shipping_email"),
    shippingCity: text("shipping_city"),
    shippingAddress: text("shipping_address"),
    paymentMethod: text("payment_method"),
    paymentStatus: text("payment_status").notNull().default("pending"),
    couponCode: text("coupon_code"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
  });

  export const orderItemsTable = pgTable("order_items", {
    id: serial("id").primaryKey(),
    orderId: integer("order_id").notNull().references(() => ordersTable.id),
    productSlug: text("product_slug"),
    productName: text("product_name").notNull(),
    productBrand: text("product_brand"),
    productImage: text("product_image"),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    quantity: integer("quantity").notNull(),
    shade: text("shade"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  });

  export const insertOrderSchema = createInsertSchema(ordersTable).omit({ id: true, createdAt: true, updatedAt: true });
  export const insertOrderItemSchema = createInsertSchema(orderItemsTable).omit({ id: true, createdAt: true });
  export type InsertOrder = z.infer<typeof insertOrderSchema>;
  export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;
  export type Order = typeof ordersTable.$inferSelect;
  export type OrderItem = typeof orderItemsTable.$inferSelect;
  