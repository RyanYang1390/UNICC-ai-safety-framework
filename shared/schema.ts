import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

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

export const aiSystems = pgTable("ai_systems", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  agencyName: text("agency_name").notNull(),
  systemType: text("system_type").notNull(),
  riskLevel: text("risk_level").notNull(),
  status: text("status").notNull(),
  owner: text("owner").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertAISystemSchema = createInsertSchema(aiSystems).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertAISystem = z.infer<typeof insertAISystemSchema>;
export type AISystem = typeof aiSystems.$inferSelect;

export type RiskLevel = "unacceptable" | "high-risk" | "limited-risk" | "minimal-risk";
export type SystemStatus = "draft" | "pending-review" | "approved" | "rejected" | "in-testing" | "deployed";
export type SystemType = "nlp" | "computer-vision" | "predictive-analytics" | "decision-support" | "other";

export interface DashboardMetrics {
  totalSystems: number;
  pendingReview: number;
  highRiskSystems: number;
  complianceRate: number;
}

export interface RiskAssessment {
  systemId: string;
  riskLevel: RiskLevel;
  fairnessScore: number;
  transparencyScore: number;
  accountabilityScore: number;
  robustnessScore: number;
  securityScore: number;
  privacyScore: number;
  explainabilityScore: number;
}

export interface TestProtocol {
  id: string;
  systemId: string;
  protocolName: string;
  status: "not-started" | "in-progress" | "completed" | "failed";
  completedSteps: number;
  totalSteps: number;
}
