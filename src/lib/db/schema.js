import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  clerkUserId: varchar("clerk_user_id", {
    length: 255,
  })
    .notNull()
    .unique(),
    defaultResearchDepth: varchar("default_research_depth", {
  length: 50,
}).default("standard").notNull(),

defaultIncludeWebSearch: boolean("default_include_web_search")
  .default(true)
  .notNull(),
  plan: varchar("plan", { length: 20 }).default("free").notNull(),
});

export const researchProjects = pgTable("research_projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  topic: text("topic").notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(),
  depth: varchar("depth", { length: 50 }).default("standard").notNull(),
  includeWebSearch: boolean("include_web_search").default(true).notNull(),

  // Generated research content
  researchPlan: text("research_plan"),
  report: text("report"),
  completedAt: timestamp("completed_at"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});