import { pgTable, text, timestamp, integer, boolean, pgEnum } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["STUDENT", "TEACHER", "ADMIN"]);

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  collegeId: text("college_id").unique(),
  email: text("email").unique(),
  name: text("name").notNull(),
  role: roleEnum("role").notNull().default("STUDENT"),
  createdAt: timestamp("created_at").defaultNow(),
});