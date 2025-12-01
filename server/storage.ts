import { 
  users, 
  aiSystems,
  riskAssessments,
  testingProtocols,
  asrbReviews,
  type User, 
  type InsertUser,
  type AISystem,
  type InsertAISystem,
  type RiskAssessment,
  type InsertRiskAssessment,
  type TestingProtocol,
  type InsertTestingProtocol,
  type AsrbReview,
  type InsertAsrbReview,
} from "@shared/schema";
import { db, isDbEnabled } from "./db";
import { eq, desc, and } from "drizzle-orm";
import { mockStorage } from "./mockStorage";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // AI System methods
  getAllAISystems(): Promise<AISystem[]>;
  getAISystem(id: string): Promise<AISystem | undefined>;
  createAISystem(system: InsertAISystem): Promise<AISystem>;
  updateAISystem(id: string, system: Partial<InsertAISystem>): Promise<AISystem | undefined>;
  deleteAISystem(id: string): Promise<void>;
  
  // Risk Assessment methods
  getRiskAssessment(systemId: string): Promise<RiskAssessment | undefined>;
  createRiskAssessment(assessment: InsertRiskAssessment): Promise<RiskAssessment>;
  updateRiskAssessment(systemId: string, assessment: Partial<InsertRiskAssessment>): Promise<RiskAssessment | undefined>;
  
  // Testing Protocol methods
  getTestingProtocols(systemId: string): Promise<TestingProtocol[]>;
  createTestingProtocol(protocol: InsertTestingProtocol): Promise<TestingProtocol>;
  updateTestingProtocol(id: string, protocol: Partial<InsertTestingProtocol>): Promise<TestingProtocol | undefined>;
  
  // ASRB Review methods
  getAsrbReviews(systemId: string): Promise<AsrbReview[]>;
  getAllAsrbReviews(): Promise<AsrbReview[]>;
  getAllPendingReviews(): Promise<AISystem[]>;
  createAsrbReview(review: InsertAsrbReview): Promise<AsrbReview>;
  getReviewStats(): Promise<{ approved: number; rejected: number }>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    if (!db) throw new Error('Database not initialized');
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    if (!db) throw new Error('Database not initialized');
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    if (!db) throw new Error('Database not initialized');
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // AI System methods
  async getAllAISystems(): Promise<AISystem[]> {
    if (!db) throw new Error('Database not initialized');
    return await db.select().from(aiSystems).orderBy(desc(aiSystems.updatedAt));
  }

  async getAISystem(id: string): Promise<AISystem | undefined> {
    if (!db) throw new Error('Database not initialized');
    const [system] = await db.select().from(aiSystems).where(eq(aiSystems.id, id));
    return system || undefined;
  }

  async createAISystem(system: InsertAISystem): Promise<AISystem> {
    if (!db) throw new Error('Database not initialized');
    const [newSystem] = await db
      .insert(aiSystems)
      .values(system)
      .returning();
    return newSystem;
  }

  async updateAISystem(id: string, system: Partial<InsertAISystem>): Promise<AISystem | undefined> {
    if (!db) throw new Error('Database not initialized');
    const [updated] = await db
      .update(aiSystems)
      .set({ ...system, updatedAt: new Date() })
      .where(eq(aiSystems.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteAISystem(id: string): Promise<void> {
    if (!db) throw new Error('Database not initialized');
    await db.delete(aiSystems).where(eq(aiSystems.id, id));
  }

  // Risk Assessment methods
  async getRiskAssessment(systemId: string): Promise<RiskAssessment | undefined> {
    if (!db) throw new Error('Database not initialized');
    const [assessment] = await db
      .select()
      .from(riskAssessments)
      .where(eq(riskAssessments.systemId, systemId));
    return assessment || undefined;
  }

  async createRiskAssessment(assessment: InsertRiskAssessment): Promise<RiskAssessment> {
    if (!db) throw new Error('Database not initialized');
    const [newAssessment] = await db
      .insert(riskAssessments)
      .values(assessment as any)
      .returning();
    return newAssessment;
  }

  async updateRiskAssessment(
    systemId: string, 
    assessment: Partial<InsertRiskAssessment>
  ): Promise<RiskAssessment | undefined> {
    if (!db) throw new Error('Database not initialized');
    const [updated] = await db
      .update(riskAssessments)
      .set({ ...assessment, updatedAt: new Date() } as any)
      .where(eq(riskAssessments.systemId, systemId))
      .returning();
    return updated || undefined;
  }

  // Testing Protocol methods
  async getTestingProtocols(systemId: string): Promise<TestingProtocol[]> {
    if (!db) throw new Error('Database not initialized');
    return await db
      .select()
      .from(testingProtocols)
      .where(eq(testingProtocols.systemId, systemId));
  }

  async createTestingProtocol(protocol: InsertTestingProtocol): Promise<TestingProtocol> {
    if (!db) throw new Error('Database not initialized');
    const [newProtocol] = await db
      .insert(testingProtocols)
      .values(protocol as any)
      .returning();
    return newProtocol;
  }

  async updateTestingProtocol(
    id: string, 
    protocol: Partial<InsertTestingProtocol>
  ): Promise<TestingProtocol | undefined> {
    if (!db) throw new Error('Database not initialized');
    const [updated] = await db
      .update(testingProtocols)
      .set({ ...protocol, updatedAt: new Date() } as any)
      .where(eq(testingProtocols.id, id))
      .returning();
    return updated || undefined;
  }

  // ASRB Review methods
  async getAsrbReviews(systemId: string): Promise<AsrbReview[]> {
    if (!db) throw new Error('Database not initialized');
    return await db
      .select()
      .from(asrbReviews)
      .where(eq(asrbReviews.systemId, systemId))
      .orderBy(desc(asrbReviews.createdAt));
  }

  async getAllAsrbReviews(): Promise<AsrbReview[]> {
    if (!db) throw new Error('Database not initialized');
    return await db
      .select()
      .from(asrbReviews)
      .orderBy(desc(asrbReviews.createdAt));
  }

  async getAllPendingReviews(): Promise<AISystem[]> {
    if (!db) throw new Error('Database not initialized');
    return await db
      .select()
      .from(aiSystems)
      .where(eq(aiSystems.status, 'pending-review'))
      .orderBy(desc(aiSystems.updatedAt));
  }

  async createAsrbReview(review: InsertAsrbReview): Promise<AsrbReview> {
    if (!db) throw new Error('Database not initialized');
    const [newReview] = await db
      .insert(asrbReviews)
      .values(review)
      .returning();
    return newReview;
  }

  async getReviewStats(): Promise<{ approved: number; rejected: number }> {
    if (!db) throw new Error('Database not initialized');
    const reviews = await db.select().from(asrbReviews);
    const approved = reviews.filter(r => r.decision === 'approved').length;
    const rejected = reviews.filter(r => r.decision === 'rejected').length;
    return { approved, rejected };
  }
}

// Use mock storage if database is not enabled
export const storage = isDbEnabled ? new DatabaseStorage() : mockStorage;
