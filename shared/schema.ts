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
  riskTier: text("risk_tier").notNull(),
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

export type RiskTier = "tier-1" | "tier-2" | "tier-3" | "tier-4";
export type RiskTierLabel = "Low Impact" | "Moderate Impact" | "High Impact" | "Prohibited";
export type SystemStatus = "draft" | "pending-review" | "approved" | "rejected" | "in-testing" | "deployed";
export type SystemType = "nlp" | "computer-vision" | "predictive-analytics" | "decision-support" | "other";
export type Framework = "un-framework" | "eu-ai-act" | "nist-ai-rmf";
export type ComplianceStatus = "pass" | "review" | "fail";

export interface DashboardMetrics {
  totalSystems: number;
  pendingReview: number;
  tier3Systems: number;
  tier4Systems: number;
}

export interface SafetyPrinciple {
  name: string;
  code: string;
  description: string;
  status: ComplianceStatus;
}

export interface RiskAssessment {
  systemId: string;
  framework: Framework;
  riskTier: RiskTier;
  principles: SafetyPrinciple[];
}

export interface TestProtocol {
  id: string;
  systemId: string;
  protocolName: string;
  status: "not-started" | "in-progress" | "completed" | "failed";
  completedSteps: number;
  totalSteps: number;
}
