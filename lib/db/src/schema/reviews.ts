import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
  import { createInsertSchema } from "drizzle-zod";
  import { z } from "zod/v4";

  export const reviewsTable = pgTable("reviews", {
    id: serial("id").primaryKey(),
    productSlug: text("product_slug").notNull(),
    clerkId: text("clerk_id"),
    authorName: text("author_name"),
    rating: integer("rating").notNull(),
    title: text("title"),
    body: text("body").notNull(),
    verified: boolean("verified").notNull().default(false),
    approved: boolean("approved").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  });

  export const insertReviewSchema = createInsertSchema(reviewsTable).omit({ id: true, createdAt: true });
  export type InsertReview = z.infer<typeof insertReviewSchema>;
  export type Review = typeof reviewsTable.$inferSelect;
  