import type {
  User,
  InsertUser,
  AISystem,
  InsertAISystem,
  RiskAssessment,
  InsertRiskAssessment,
  TestingProtocol,
  InsertTestingProtocol,
  AsrbReview,
  InsertAsrbReview,
  SafetyPrinciple,
  ProtocolStep,
} from "@shared/schema";
import type { IStorage } from "./storage";

/**
 * Mock storage implementation for development without database
 * Uses in-memory storage that persists only during server runtime
 */
class MockStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private systems: Map<string, AISystem> = new Map();
  private assessments: Map<string, RiskAssessment> = new Map();
  private protocols: Map<string, TestingProtocol[]> = new Map();
  private reviews: Map<string, AsrbReview> = new Map();

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    for (const user of Array.from(this.users.values())) {
      if (user.username === username) {
        return user;
      }
    }
    return undefined;
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      username: user.username,
      password: user.password,
    };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  // AI System methods
  async getAllAISystems(): Promise<AISystem[]> {
    return Array.from(this.systems.values()).sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  async getAISystem(id: string): Promise<AISystem | undefined> {
    return this.systems.get(id);
  }

  async createAISystem(system: InsertAISystem): Promise<AISystem> {
    const newSystem: AISystem = {
      id: `system_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: system.name,
      description: system.description,
      agencyName: system.agencyName,
      systemType: system.systemType,
      riskTier: system.riskTier,
      status: system.status || 'draft',
      owner: system.owner,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.systems.set(newSystem.id, newSystem);
    return newSystem;
  }

  async updateAISystem(id: string, system: Partial<InsertAISystem>): Promise<AISystem | undefined> {
    const existing = this.systems.get(id);
    if (!existing) return undefined;

    const updated: AISystem = {
      ...existing,
      ...system,
      updatedAt: new Date(),
    };
    this.systems.set(id, updated);
    return updated;
  }

  async deleteAISystem(id: string): Promise<void> {
    this.systems.delete(id);
    // Also delete related assessments and protocols
    this.assessments.delete(id);
    this.protocols.delete(id);
  }

  // Risk Assessment methods
  async getRiskAssessment(systemId: string): Promise<RiskAssessment | undefined> {
    return this.assessments.get(systemId);
  }

  async createRiskAssessment(assessment: InsertRiskAssessment): Promise<RiskAssessment> {
    const newAssessment: RiskAssessment = {
      id: `assessment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      systemId: assessment.systemId,
      framework: assessment.framework,
      riskTier: assessment.riskTier,
      principles: Array.isArray(assessment.principles) ? assessment.principles as SafetyPrinciple[] : [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.assessments.set(assessment.systemId, newAssessment);
    return newAssessment;
  }

  async updateRiskAssessment(
    systemId: string,
    assessment: Partial<InsertRiskAssessment>
  ): Promise<RiskAssessment | undefined> {
    const existing = this.assessments.get(systemId);
    if (!existing) {
      // Create if doesn't exist
      if (assessment.framework && assessment.riskTier && assessment.principles) {
        return this.createRiskAssessment({
          systemId,
          framework: assessment.framework,
          riskTier: assessment.riskTier,
          principles: assessment.principles,
        });
      }
      return undefined;
    }

    const updated: RiskAssessment = {
      ...existing,
      ...assessment,
      principles: assessment.principles ? (Array.isArray(assessment.principles) ? assessment.principles as SafetyPrinciple[] : existing.principles) : existing.principles,
      updatedAt: new Date(),
    };
    this.assessments.set(systemId, updated);
    return updated;
  }

  // Testing Protocol methods
  async getTestingProtocols(systemId: string): Promise<TestingProtocol[]> {
    return this.protocols.get(systemId) || [];
  }

  async createTestingProtocol(protocol: InsertTestingProtocol): Promise<TestingProtocol> {
    const newProtocol: TestingProtocol = {
      id: `protocol_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      systemId: protocol.systemId,
      protocolName: protocol.protocolName,
      protocolId: protocol.protocolId,
      status: protocol.status || 'not-started',
      steps: Array.isArray(protocol.steps) ? protocol.steps as ProtocolStep[] : [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const systemProtocols = this.protocols.get(protocol.systemId) || [];
    systemProtocols.push(newProtocol);
    this.protocols.set(protocol.systemId, systemProtocols);
    return newProtocol;
  }

  async updateTestingProtocol(
    id: string,
    protocol: Partial<InsertTestingProtocol>
  ): Promise<TestingProtocol | undefined> {
    // Find the protocol
    for (const [systemId, protocols] of Array.from(this.protocols.entries())) {
      const index = protocols.findIndex((p: TestingProtocol) => p.id === id);
      if (index !== -1) {
        const updated: TestingProtocol = {
          ...protocols[index],
          ...protocol,
          steps: protocol.steps ? (Array.isArray(protocol.steps) ? protocol.steps as ProtocolStep[] : protocols[index].steps) : protocols[index].steps,
          updatedAt: new Date(),
        };
        protocols[index] = updated;
        return updated;
      }
    }
    return undefined;
  }

  // ASRB Review methods
  async getAsrbReviews(systemId: string): Promise<AsrbReview[]> {
    const reviews: AsrbReview[] = [];
    for (const review of Array.from(this.reviews.values())) {
      if (review.systemId === systemId) {
        reviews.push(review);
      }
    }
    return reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getAllAsrbReviews(): Promise<AsrbReview[]> {
    return Array.from(this.reviews.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getAllPendingReviews(): Promise<AISystem[]> {
    const pendingSystems: AISystem[] = [];
    for (const system of Array.from(this.systems.values())) {
      if (system.status === 'pending-review') {
        pendingSystems.push(system);
      }
    }
    return pendingSystems.sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  async createAsrbReview(review: InsertAsrbReview): Promise<AsrbReview> {
    const newReview: AsrbReview = {
      id: `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      systemId: review.systemId,
      reviewerName: review.reviewerName,
      decision: review.decision,
      comments: review.comments || null,
      createdAt: new Date(),
    };
    this.reviews.set(newReview.id, newReview);

    // Update system status
    const system = this.systems.get(review.systemId);
    if (system) {
      system.status = review.decision === 'approved' ? 'approved' : 'rejected';
      system.updatedAt = new Date();
    }

    return newReview;
  }

  async getReviewStats(): Promise<{ approved: number; rejected: number }> {
    let approved = 0;
    let rejected = 0;
    for (const review of Array.from(this.reviews.values())) {
      if (review.decision === 'approved') approved++;
      if (review.decision === 'rejected') rejected++;
    }
    return { approved, rejected };
  }
}

export const mockStorage = new MockStorage();

