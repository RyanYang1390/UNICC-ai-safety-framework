import type { AISystem, InsertAISystem, RiskAssessment, InsertRiskAssessment } from "@shared/schema";

export async function apiRequest<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Request failed" }));
    throw new Error(error.error || "Request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

// AI Systems API
export const systemsApi = {
  getAll: () => apiRequest<AISystem[]>("/api/systems"),
  getById: (id: string) => apiRequest<AISystem>(`/api/systems/${id}`),
  create: (data: InsertAISystem) =>
    apiRequest<AISystem>("/api/systems", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<InsertAISystem>) =>
    apiRequest<AISystem>(`/api/systems/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest<void>(`/api/systems/${id}`, {
      method: "DELETE",
    }),
};

// Risk Assessments API
export const riskAssessmentsApi = {
  getBySystemId: (systemId: string) =>
    apiRequest<RiskAssessment>(`/api/risk-assessments/${systemId}`),
  create: (data: InsertRiskAssessment) =>
    apiRequest<RiskAssessment>("/api/risk-assessments", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (systemId: string, data: Partial<InsertRiskAssessment>) =>
    apiRequest<RiskAssessment>(`/api/risk-assessments/${systemId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// Dashboard Metrics API
export const dashboardApi = {
  getMetrics: () =>
    apiRequest<{
      totalSystems: number;
      pendingReview: number;
      tier3Systems: number;
      tier4Systems: number;
    }>("/api/dashboard/metrics"),
};

// Testing Protocols API
export const testingProtocolsApi = {
  getProtocols: (systemId: string) =>
    apiRequest<any[]>(`/api/testing-protocols/${systemId}`),
  create: (data: any) =>
    apiRequest<any>("/api/testing-protocols", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest<any>(`/api/testing-protocols/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// ASRB Reviews API
export const asrbApi = {
  getPendingReviews: () => apiRequest<AISystem[]>("/api/asrb-reviews/pending"),
  getReviewHistory: () => apiRequest<any[]>("/api/asrb-reviews/history"),
  getReviewStats: () => apiRequest<{ approved: number; rejected: number }>("/api/asrb-reviews/stats"),
  getReviews: (systemId: string) =>
    apiRequest<any[]>(`/api/asrb-reviews/system/${systemId}`),
  createReview: (data: { systemId: string; reviewerName: string; decision: string; comments?: string }) =>
    apiRequest<any>("/api/asrb-reviews", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
