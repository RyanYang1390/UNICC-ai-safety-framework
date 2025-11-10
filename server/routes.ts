import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertAISystemSchema,
  insertRiskAssessmentSchema,
  insertTestingProtocolSchema,
  insertAsrbReviewSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Systems routes
  app.get("/api/systems", async (req, res) => {
    try {
      const systems = await storage.getAllAISystems();
      res.json(systems);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch systems" });
    }
  });

  app.get("/api/systems/:id", async (req, res) => {
    try {
      const system = await storage.getAISystem(req.params.id);
      if (!system) {
        return res.status(404).json({ error: "System not found" });
      }
      res.json(system);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch system" });
    }
  });

  app.post("/api/systems", async (req, res) => {
    try {
      const validatedData = insertAISystemSchema.parse(req.body);
      const newSystem = await storage.createAISystem(validatedData);
      res.status(201).json(newSystem);
    } catch (error) {
      res.status(400).json({ error: "Invalid system data" });
    }
  });

  app.put("/api/systems/:id", async (req, res) => {
    try {
      const updated = await storage.updateAISystem(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "System not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to update system" });
    }
  });

  app.delete("/api/systems/:id", async (req, res) => {
    try {
      await storage.deleteAISystem(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete system" });
    }
  });

  // Risk Assessment routes
  app.get("/api/risk-assessments/:systemId", async (req, res) => {
    try {
      const assessment = await storage.getRiskAssessment(req.params.systemId);
      if (!assessment) {
        return res.status(404).json({ error: "Assessment not found" });
      }
      res.json(assessment);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch assessment" });
    }
  });

  app.post("/api/risk-assessments", async (req, res) => {
    try {
      const validatedData = insertRiskAssessmentSchema.parse(req.body);
      const newAssessment = await storage.createRiskAssessment(validatedData);
      res.status(201).json(newAssessment);
    } catch (error) {
      res.status(400).json({ error: "Invalid assessment data" });
    }
  });

  app.put("/api/risk-assessments/:systemId", async (req, res) => {
    try {
      const updated = await storage.updateRiskAssessment(req.params.systemId, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Assessment not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to update assessment" });
    }
  });

  // Testing Protocols routes
  app.get("/api/testing-protocols/:systemId", async (req, res) => {
    try {
      const protocols = await storage.getTestingProtocols(req.params.systemId);
      res.json(protocols);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch protocols" });
    }
  });

  app.post("/api/testing-protocols", async (req, res) => {
    try {
      const validatedData = insertTestingProtocolSchema.parse(req.body);
      const newProtocol = await storage.createTestingProtocol(validatedData);
      res.status(201).json(newProtocol);
    } catch (error) {
      res.status(400).json({ error: "Invalid protocol data" });
    }
  });

  app.put("/api/testing-protocols/:id", async (req, res) => {
    try {
      const updated = await storage.updateTestingProtocol(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Protocol not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to update protocol" });
    }
  });

  // ASRB Review routes
  app.get("/api/asrb-reviews/system/:systemId", async (req, res) => {
    try {
      const reviews = await storage.getAsrbReviews(req.params.systemId);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.get("/api/asrb-reviews/pending", async (req, res) => {
    try {
      const pendingSystems = await storage.getAllPendingReviews();
      res.json(pendingSystems);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pending reviews" });
    }
  });

  app.get("/api/asrb-reviews/history", async (req, res) => {
    try {
      const allReviews = await storage.getAllAsrbReviews();
      res.json(allReviews);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch review history" });
    }
  });

  app.get("/api/asrb-reviews/stats", async (req, res) => {
    try {
      const stats = await storage.getReviewStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch review stats" });
    }
  });

  app.post("/api/asrb-reviews", async (req, res) => {
    try {
      const validatedData = insertAsrbReviewSchema.parse(req.body);
      const newReview = await storage.createAsrbReview(validatedData);
      
      // Update system status based on decision
      if (validatedData.decision === 'approved') {
        await storage.updateAISystem(validatedData.systemId, { status: 'approved' });
      } else if (validatedData.decision === 'rejected') {
        await storage.updateAISystem(validatedData.systemId, { status: 'rejected' });
      }
      
      res.status(201).json(newReview);
    } catch (error) {
      res.status(400).json({ error: "Invalid review data" });
    }
  });

  // Dashboard metrics route
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      const systems = await storage.getAllAISystems();
      const metrics = {
        totalSystems: systems.length,
        pendingReview: systems.filter(s => s.status === 'pending-review').length,
        tier3Systems: systems.filter(s => s.riskTier === 'tier-3').length,
        tier4Systems: systems.filter(s => s.riskTier === 'tier-4').length,
      };
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch metrics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
