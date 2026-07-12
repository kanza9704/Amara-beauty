import { pgTable, text, serial, timestamp, numeric, integer, boolean } from "drizzle-orm/pg-core";
  import { createInsertSchema } from "drizzle-zod";
  import { z } from "zod/v4";

  export const couponsTable = pgTable("coupons", {
    id: serial("id").primaryKey(),
    code: text("code").unique().notNull(),
    type: text("type").notNull().default("percentage"),
    value: numeric("value", { precision: 10, scale: 2 }).notNull(),
    minOrder: numeric("min_order", { precision: 10, scale: 2 }).notNull().default("0"),
    maxUses: integer("max_uses"),
    usesCount: integer("uses_count").notNull().default(0),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    active: boolean("active").notNull().default(true),
    description: text("description"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  });

  export const insertCouponSchema = createInsertSchema(couponsTable).omit({ id: true, createdAt: true });
  export type InsertCoupon = z.infer<typeof insertCouponSchema>;
  export type Coupon = typeof couponsTable.$inferSelect;
  