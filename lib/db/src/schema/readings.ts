import { pgTable, serial, text, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const readingsTable = pgTable("readings", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  impedance: real("impedance").notNull(),
  temperature: real("temperature").notNull(),
  pH: real("ph").notNull(),
  microbial: real("microbial").notNull(),
  status: text("status").notNull(),
  confidence: real("confidence").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertReadingSchema = createInsertSchema(readingsTable).omit({
  id: true,
  timestamp: true,
});

export type InsertReading = z.infer<typeof insertReadingSchema>;
export type Reading = typeof readingsTable.$inferSelect;
