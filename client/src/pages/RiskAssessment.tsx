import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import RiskBadge from "@/components/RiskBadge";
import ComplianceIndicator from "@/components/ComplianceIndicator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Scale, Eye, Lock, Cpu, UserCheck, FileCheck, ShieldCheck } from "lucide-react";
import { systemsApi, riskAssessmentsApi } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { generateReport } from "@/lib/reportGenerator";
import RiskClassification from "@/components/RiskClassification";
import type { Framework, ComplianceStatus, RiskTier, SafetyPrinciple } from "@shared/schema";

interface LocalSafetyPrinciple extends SafetyPrinciple {
  icon: React.ElementType;
}

const unFrameworkPrinciples: LocalSafetyPrinciple[] = [
  {
    name: "Fairness",
    code: "F1",
    description: "Tested under demographic parity and equal opportunity metrics",
    icon: Scale,
    status: "pass",
  },
  {
    name: "Transparency",
    code: "T1",
    description: "Clear documentation of purpose, capabilities, and limitations",
    icon: Eye,
    status: "pass",
  },
  {
    name: "Accountability",
    code: "A1",
    description: "Defined roles and responsibilities throughout system lifecycle",
    icon: UserCheck,
    status: "review",
  },
  {
    name: "Robustness",
    code: "R1",
    description: "Validated performance under expected and adversarial conditions",
    icon: ShieldCheck,
    status: "pass",
  },
  {
    name: "Security",
    code: "S1",
    description: "Protected against unauthorized access and manipulation",
    icon: Lock,
    status: "pass",
  },
  {
    name: "Privacy",
    code: "P1",
    description: "Data minimization and purpose limitation enforced",
    icon: FileCheck,
    status: "review",
  },
  {
    name: "Explainability",
    code: "E1",
    description: "Mechanisms exist to explain system outputs to stakeholders",
    icon: Cpu,
    status: "pass",
  },
];

const euAIActRequirements: LocalSafetyPrinciple[] = [
  {
    name: "Risk Management System",
    code: "EU-1",
    description: "Continuous risk identification, assessment, and mitigation",
    icon: ShieldCheck,
    status: "pass",
  },
  {
    name: "Data Governance",
    code: "EU-2",
    description: "Training, validation, and testing datasets are appropriate and representative",
    icon: FileCheck,
    status: "pass",
  },
  {
    name: "Technical Documentation",
    code: "EU-3",
    description: "Comprehensive documentation enabling conformity assessment",
    icon: FileCheck,
    status: "review",
  },
  {
    name: "Record-Keeping",
    code: "EU-4",
    description: "Automatic logging of events for traceability",
    icon: FileCheck,
    status: "pass",
  },
  {
    name: "Transparency Requirements",
    code: "EU-5",
    description: "Clear information provision to deployers and users",
    icon: Eye,
    status: "pass",
  },
  {
    name: "Human Oversight",
    code: "EU-6",
    description: "Effective human oversight measures during system use",
    icon: UserCheck,
    status: "pass",
  },
  {
    name: "Accuracy & Robustness",
    code: "EU-7",
    description: "System achieves appropriate accuracy and resilience levels",
    icon: ShieldCheck,
    status: "review",
  },
];

const nistAIRMFPhases: LocalSafetyPrinciple[] = [
  {
    name: "Govern",
    code: "NIST-G",
    description: "Organizational AI governance structure and policies established",
    icon: UserCheck,
    status: "pass",
  },
  {
    name: "Map",
    code: "NIST-M",
    description: "AI system context, risks, and impacts documented",
    icon: FileCheck,
    status: "pass",
  },
  {
    name: "Measure",
    code: "NIST-ME",
    description: "AI risks quantified and analyzed using appropriate methods",
    icon: Scale,
    status: "review",
  },
  {
    name: "Manage",
    code: "NIST-MA",
    description: "Risk treatment and monitoring controls implemented",
    icon: ShieldCheck,
    status: "pass",
  },
];

/**
 * Risk Assessment Page
 * 
 * Implements the UN AI Safety Testing Framework workflow:
 * 1. Framework Selection (UN/EU/NIST)
 * 2. Risk Tier Classification (Tier 1-4)
 * 3. Compliance Assessment (Pass/Review/Fail)
 * 4. Report Generation (Framework-specific)
 * 
 * All user selections are persisted to localStorage for restoration.
 */
export default function RiskAssessment() {
  const { toast } = useToast();
  const [selectedSystem, setSelectedSystem] = useState<string>("");
  const [framework, setFramework] = useState<Framework>("un-framework");
  const [riskTier, setRiskTier] = useState<RiskTier>("tier-2");
  const [principles, setPrinciples] = useState<LocalSafetyPrinciple[]>(unFrameworkPrinciples);

  const { data: systems = [] } = useQuery({
    queryKey: ["/api/systems"],
    queryFn: systemsApi.getAll,
  });

  const { data: existingAssessment } = useQuery({
    queryKey: ["/api/risk-assessments", selectedSystem],
    queryFn: () => riskAssessmentsApi.getBySystemId(selectedSystem),
    enabled: !!selectedSystem,
  });

  // Load persisted data from localStorage on mount
  useEffect(() => {
    const savedFramework = localStorage.getItem("frameworkChoice") as Framework | null;
    const savedRiskTier = localStorage.getItem("riskTier") as RiskTier | null;
    const savedComplianceResults = localStorage.getItem("complianceResults");

    if (savedFramework) {
      setFramework(savedFramework);
    }
    if (savedRiskTier) {
      setRiskTier(savedRiskTier);
    }
  }, []);

  // Load assessment data when system is selected
  useEffect(() => {
    if (existingAssessment) {
      setFramework(existingAssessment.framework as Framework);
      setRiskTier(existingAssessment.riskTier as RiskTier);
      
      // Save to localStorage
      localStorage.setItem("frameworkChoice", existingAssessment.framework);
      localStorage.setItem("riskTier", existingAssessment.riskTier);
      
      const basePrinciples = 
        existingAssessment.framework === "un-framework" ? unFrameworkPrinciples :
        existingAssessment.framework === "eu-ai-act" ? euAIActRequirements :
        nistAIRMFPhases;
      
      const mergedPrinciples = basePrinciples.map(p => {
        const saved = existingAssessment.principles.find(sp => sp.code === p.code);
        return saved ? { ...p, status: saved.status } : p;
      });
      
      setPrinciples(mergedPrinciples);
      
      // Save compliance results
      localStorage.setItem("complianceResults", JSON.stringify(mergedPrinciples.map(({ icon, ...p }) => p)));
    }
  }, [existingAssessment]);

  // Step 3: Save Assessment - Persist to localStorage and API
  const saveMutation = useMutation({
    mutationFn: async () => {
      const principlesData = principles.map(({ icon, ...p }) => p);
      
      // Save to localStorage
      localStorage.setItem("frameworkChoice", framework);
      localStorage.setItem("riskTier", riskTier);
      localStorage.setItem("complianceResults", JSON.stringify(principlesData));
      
      if (existingAssessment) {
        return riskAssessmentsApi.update(selectedSystem, {
          framework,
          riskTier,
          principles: principlesData,
        });
      } else {
        return riskAssessmentsApi.create({
          systemId: selectedSystem,
          framework,
          riskTier,
          principles: principlesData,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/risk-assessments", selectedSystem] });
      toast({
        title: "Assessment Saved",
        description: "Risk assessment has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Save Failed",
        description: "Failed to save risk assessment. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Step 1: Framework Selection - Save to localStorage
  const handleFrameworkChange = (value: Framework) => {
    setFramework(value);
    localStorage.setItem("frameworkChoice", value);
    
    if (value === "un-framework") {
      setPrinciples(unFrameworkPrinciples);
    } else if (value === "eu-ai-act") {
      setPrinciples(euAIActRequirements);
    } else if (value === "nist-ai-rmf") {
      setPrinciples(nistAIRMFPhases);
    }
  };

  const togglePrincipleStatus = (index: number) => {
    setPrinciples(
      principles.map((p, i) => {
        if (i === index) {
          const statuses: ComplianceStatus[] = ["pass", "review", "fail"];
          const currentIndex = statuses.indexOf(p.status);
          const nextStatus = statuses[(currentIndex + 1) % statuses.length];
          return { ...p, status: nextStatus };
        }
        return p;
      })
    );
    
    // Save compliance results to localStorage
    const complianceResults = principles.map(({ icon, ...p }) => p);
    localStorage.setItem("complianceResults", JSON.stringify(complianceResults));
  };

  // Step 4: Report Generation - Generate framework-specific report
  const handleGenerateReport = () => {
    if (!selectedSystem) {
      toast({
        title: "No System Selected",
        description: "Please select an AI system before generating a report.",
        variant: "destructive",
      });
      return;
    }

    const system = systems.find((s) => s.id === selectedSystem);
    const asrbStatus = localStorage.getItem("asrbStatus") || system?.status || "Not Submitted";
    const asrbDecision = system?.status === "approved" ? "Approved" : 
                        system?.status === "rejected" ? "Rejected" : 
                        system?.status === "pending-review" ? "Pending Review" : undefined;
    const asrbComments = localStorage.getItem("asrbComments") || undefined;

    // Save current state to localStorage
    localStorage.setItem("frameworkChoice", framework);
    localStorage.setItem("riskTier", riskTier);
    localStorage.setItem("complianceResults", JSON.stringify(principles.map(({ icon, ...p }) => p)));
    localStorage.setItem("asrbStatus", asrbStatus);

    // Generate report
    generateReport({
      framework,
      riskTier,
      principles: principles.map(({ icon, ...p }) => p),
      systemName: system?.name,
      agencyName: system?.agencyName,
      asrbStatus,
      asrbDecision,
      asrbComments,
      reportGeneratedAt: new Date().toISOString(),
    });

    toast({
      title: "Report Generated",
      description: "Your compliance report has been generated and downloaded.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-risk-assessment-title">
          Risk Assessment
        </h1>
        <p className="text-muted-foreground mt-1">
          Evaluate AI systems using tier-based qualitative risk classification
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Select AI System</CardTitle>
            <CardDescription>Choose a system to assess</CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={selectedSystem} onValueChange={setSelectedSystem}>
              <SelectTrigger data-testid="select-system">
                <SelectValue placeholder="Select an AI system..." />
              </SelectTrigger>
              <SelectContent>
                {systems.length === 0 ? (
                  <SelectItem value="none" disabled>No systems registered</SelectItem>
                ) : (
                  systems.map((system) => (
                    <SelectItem key={system.id} value={system.id}>
                      {system.name} ({system.agencyName})
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Assessment Framework</CardTitle>
            <CardDescription>Select evaluation methodology</CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={framework} onValueChange={handleFrameworkChange} disabled={!selectedSystem}>
              <SelectTrigger data-testid="select-framework">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="un-framework">UN Framework (Tier-Based)</SelectItem>
                <SelectItem value="eu-ai-act">EU AI Act (High-Risk Compliance)</SelectItem>
                <SelectItem value="nist-ai-rmf">NIST AI RMF (Process Phases)</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {!selectedSystem ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              Select an AI system to begin risk assessment
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>
                    {framework === "un-framework" && "Core Safety Benchmarks"}
                    {framework === "eu-ai-act" && "EU AI Act Compliance Checklist"}
                    {framework === "nist-ai-rmf" && "NIST AI RMF Process Phases"}
                  </CardTitle>
                  <CardDescription>
                    {framework === "un-framework" &&
                      "Evaluate compliance with UN Safety Testing Framework principles"}
                    {framework === "eu-ai-act" &&
                      "High-Risk AI System requirements per Annex III"}
                    {framework === "nist-ai-rmf" &&
                      "Govern → Map → Measure → Manage lifecycle phases"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Principle</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {principles.map((principle, index) => (
                        <TableRow key={principle.code}>
                          <TableCell className="font-mono text-sm">{principle.code}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <principle.icon className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">{principle.name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {principle.description}
                          </TableCell>
                          <TableCell className="text-right">
                            <button
                              onClick={() => togglePrincipleStatus(index)}
                              className="inline-block"
                              data-testid={`button-toggle-${principle.code}`}
                            >
                              <ComplianceIndicator status={principle.status} />
                            </button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  className="flex-1" 
                  onClick={() => saveMutation.mutate()}
                  disabled={saveMutation.isPending}
                  data-testid="button-save-draft"
                >
                  {saveMutation.isPending ? "Saving..." : "Save Draft"}
                </Button>
                <Button 
                  className="flex-1" 
                  onClick={() => {
                    saveMutation.mutate();
                    systemsApi.update(selectedSystem, { status: 'pending-review' });
                  }}
                  disabled={saveMutation.isPending}
                  data-testid="button-submit-assessment"
                >
                  Submit Assessment
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              <RiskClassification
                framework={framework}
                onTierChange={(tier) => {
                  setRiskTier(tier);
                  localStorage.setItem("riskTier", tier);
                }}
                initialTier={riskTier}
              />

              <Card>
                <CardHeader>
                  <CardTitle>Assessment Guidance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <strong className="text-foreground">Tier 1 (Low Impact):</strong>
                    <p>Minimal oversight required. Basic documentation and periodic review.</p>
                  </div>
                  <div>
                    <strong className="text-foreground">Tier 2 (Moderate Impact):</strong>
                    <p>Requires Core Safety Benchmark testing and ASRB review.</p>
                  </div>
                  <div>
                    <strong className="text-foreground">Tier 3 (High Impact):</strong>
                    <p>Requires Core + Adversarial Resilience Testing and full ASRB approval.</p>
                  </div>
                  <div>
                    <strong className="text-foreground">Tier 4 – Prohibited (Unacceptable Risk):</strong>
                    <p>Development or deployment PROHIBITED. Unacceptable risk.</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="mb-3">Generate Report</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    className="w-full" 
                    data-testid="button-generate-report"
                    disabled={!selectedSystem}
                    onClick={handleGenerateReport}
                  >
                    Generate
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    Includes framework selection, tier classification, compliance results, and ASRB
                    approval status
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
