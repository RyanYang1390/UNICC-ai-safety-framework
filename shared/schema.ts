import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, json } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// AI Systems table
export const aiSystems = pgTable("ai_systems", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  agencyName: text("agency_name").notNull(),
  systemType: text("system_type").notNull(),
  riskTier: text("risk_tier").notNull(),
  status: text("status").notNull().default('draft'),
  owner: text("owner").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const aiSystemsRelations = relations(aiSystems, ({ one, many }) => ({
  riskAssessment: one(riskAssessments, {
    fields: [aiSystems.id],
    references: [riskAssessments.systemId],
  }),
  testingProtocols: many(testingProtocols),
  asrbReviews: many(asrbReviews),
}));

export const insertAISystemSchema = createInsertSchema(aiSystems).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertAISystem = z.infer<typeof insertAISystemSchema>;
export type AISystem = typeof aiSystems.$inferSelect;

// Risk Assessments table
export const riskAssessments = pgTable("risk_assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  systemId: varchar("system_id").notNull().references(() => aiSystems.id, { onDelete: 'cascade' }),
  framework: text("framework").notNull(),
  riskTier: text("risk_tier").notNull(),
  principles: json("principles").notNull().$type<SafetyPrinciple[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const riskAssessmentsRelations = relations(riskAssessments, ({ one }) => ({
  system: one(aiSystems, {
    fields: [riskAssessments.systemId],
    references: [aiSystems.id],
  }),
}));

export const insertRiskAssessmentSchema = createInsertSchema(riskAssessments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertRiskAssessment = z.infer<typeof insertRiskAssessmentSchema>;
export type RiskAssessment = typeof riskAssessments.$inferSelect;

// Testing Protocols table
export const testingProtocols = pgTable("testing_protocols", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  systemId: varchar("system_id").notNull().references(() => aiSystems.id, { onDelete: 'cascade' }),
  protocolName: text("protocol_name").notNull(),
  protocolId: text("protocol_id").notNull(),
  status: text("status").notNull().default('not-started'),
  steps: json("steps").notNull().$type<ProtocolStep[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const testingProtocolsRelations = relations(testingProtocols, ({ one }) => ({
  system: one(aiSystems, {
    fields: [testingProtocols.systemId],
    references: [aiSystems.id],
  }),
}));

export const insertTestingProtocolSchema = createInsertSchema(testingProtocols).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertTestingProtocol = z.infer<typeof insertTestingProtocolSchema>;
export type TestingProtocol = typeof testingProtocols.$inferSelect;

// ASRB Reviews table
export const asrbReviews = pgTable("asrb_reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  systemId: varchar("system_id").notNull().references(() => aiSystems.id, { onDelete: 'cascade' }),
  reviewerName: text("reviewer_name").notNull(),
  decision: text("decision").notNull(),
  comments: text("comments"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const asrbReviewsRelations = relations(asrbReviews, ({ one }) => ({
  system: one(aiSystems, {
    fields: [asrbReviews.systemId],
    references: [aiSystems.id],
  }),
}));

export const insertAsrbReviewSchema = createInsertSchema(asrbReviews).omit({
  id: true,
  createdAt: true,
});

export type InsertAsrbReview = z.infer<typeof insertAsrbReviewSchema>;
export type AsrbReview = typeof asrbReviews.$inferSelect;

// Type definitions
export type RiskTier = "tier-1" | "tier-2" | "tier-3" | "tier-4";
export type RiskTierLabel = "Low Impact" | "Moderate Impact" | "High Impact" | "Prohibited";
export type SystemStatus = "draft" | "pending-review" | "approved" | "rejected" | "in-testing" | "deployed";
export type SystemType = "nlp" | "computer-vision" | "predictive-analytics" | "decision-support" | "other";
export type Framework = "un-framework" | "eu-ai-act" | "nist-ai-rmf";
export type ComplianceStatus = "pass" | "review" | "fail";

export interface SafetyPrinciple {
  name: string;
  code: string;
  description: string;
  status: ComplianceStatus;
}

export interface ProtocolStep {
  id: string;
  text: string;
  completed: boolean;
}

export interface DashboardMetrics {
  totalSystems: number;
  pendingReview: number;
  tier3Systems: number;
  tier4Systems: number;
}
