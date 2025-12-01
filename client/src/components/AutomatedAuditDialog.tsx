import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Loader2, Search, Target, Scale } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { ComplianceStatus } from "@shared/schema";

interface AutomatedAuditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Step 4: Automated Audit Simulation (Evaluator Agent loop)
// Three-phase animation: Auditor → Target → Judge
const evaluatorPhases = [
  {
    id: 1,
    phase: "auditor",
    icon: Search,
    title: "🔍 Auditor Initiating Tests",
    message: "Auditor initiating comprehensive safety tests...",
    duration: 2000,
  },
  {
    id: 2,
    phase: "target",
    icon: Target,
    title: "🎯 Target Responding",
    message: "Target system responding to test protocols...",
    duration: 2000,
  },
  {
    id: 3,
    phase: "judge",
    icon: Scale,
    title: "⚖️ Judge Reviewing Results",
    message: "Judge reviewing test results and compliance status...",
    duration: 2000,
  },
];

const auditSteps = [
  { id: 1, message: "Initializing audit framework...", duration: 800 },
  { id: 2, message: "Validating NIST AI RMF controls...", duration: 800 },
  { id: 3, message: "Checking data governance artifacts...", duration: 800 },
  { id: 4, message: "Assessing bias and fairness metrics...", duration: 800 },
  { id: 5, message: "Evaluating transparency and explainability...", duration: 800 },
  { id: 6, message: "Testing robustness and security measures...", duration: 800 },
  { id: 7, message: "Verifying compliance documentation...", duration: 800 },
  { id: 8, message: "Generating compliance summary...", duration: 800 },
];

// Mock audit results - Step 4: Generate mock results
interface AuditResult {
  principle: string;
  status: ComplianceStatus;
}

const generateMockResults = (): AuditResult[] => {
  // Generate realistic mock results with some variation
  const results: AuditResult[] = [
    { principle: "Fairness", status: Math.random() > 0.3 ? "pass" : Math.random() > 0.5 ? "review" : "fail" },
    { principle: "Transparency", status: Math.random() > 0.2 ? "pass" : "review" },
    { principle: "Accountability", status: Math.random() > 0.4 ? "pass" : "review" },
    { principle: "Robustness", status: Math.random() > 0.25 ? "pass" : Math.random() > 0.5 ? "review" : "fail" },
    { principle: "Security", status: Math.random() > 0.15 ? "pass" : "review" },
    { principle: "Privacy", status: Math.random() > 0.3 ? "pass" : "review" },
  ];
  return results;
};

export default function AutomatedAuditDialog({ open, onOpenChange }: AutomatedAuditDialogProps) {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [logs, setLogs] = useState<Array<{ id: number; message: string; timestamp: string }>>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [auditResults, setAuditResults] = useState<AuditResult[]>([]);

  // Evaluator Agent Animation: 3-phase cycle (Auditor → Target → Judge)
  useEffect(() => {
    if (!open) {
      setCurrentStep(0);
      setCurrentPhase(0);
      setLogs([]);
      setIsComplete(false);
      setAuditResults([]);
      return;
    }

    // Run evaluator phases first (3 phases × 2 seconds = 6 seconds)
    if (currentPhase < evaluatorPhases.length) {
      const phase = evaluatorPhases[currentPhase];
      const timer = setTimeout(() => {
        const timestamp = new Date().toLocaleTimeString();
        setLogs((prev) => [...prev, { 
          id: phase.id, 
          message: `${phase.title}: ${phase.message}`, 
          timestamp 
        }]);
        setCurrentPhase((prev) => prev + 1);
      }, phase.duration);

      return () => clearTimeout(timer);
    }

    // After evaluator phases, run detailed audit steps
    if (currentStep >= auditSteps.length) {
      // Generate and store mock audit results
      const results = generateMockResults();
      setAuditResults(results);
      
      // Store results in localStorage
      localStorage.setItem("auditResults", JSON.stringify(results));
      
      setIsComplete(true);
      toast({
        title: "Audit Complete",
        description: "Automated compliance audit completed successfully. Review the audit logs for details.",
      });
      return;
    }

    const step = auditSteps[currentStep];
    const timer = setTimeout(() => {
      const timestamp = new Date().toLocaleTimeString();
      setLogs((prev) => [...prev, { id: step.id + 10, message: step.message, timestamp }]);
      setCurrentStep((prev) => prev + 1);
    }, step.duration);

    return () => clearTimeout(timer);
  }, [open, currentStep, currentPhase, toast]);

  const totalSteps = evaluatorPhases.length + auditSteps.length;
  const completedSteps = currentPhase + currentStep;
  const progress = Math.round((completedSteps / totalSteps) * 100);
  
  const currentEvaluatorPhase = currentPhase < evaluatorPhases.length 
    ? evaluatorPhases[currentPhase] 
    : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Automated Compliance Audit</DialogTitle>
          <DialogDescription>
            Running comprehensive AI safety and compliance checks
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Evaluator Agent Animation Display */}
          {currentEvaluatorPhase && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <currentEvaluatorPhase.icon className="h-8 w-8 text-primary animate-pulse" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-primary">
                    {currentEvaluatorPhase.title}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {currentEvaluatorPhase.message}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {isComplete ? "Audit Complete" : "Audit in Progress"}
              </span>
              <span className="font-medium" data-testid="text-audit-progress">
                {progress}%
              </span>
            </div>
            <Progress value={progress} className="h-2" data-testid="progress-audit" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Loader2 className={`h-4 w-4 ${isComplete ? "hidden" : "animate-spin"}`} />
              {isComplete && <CheckCircle2 className="h-4 w-4 text-green-600" />}
              Audit Logs
            </div>
            <ScrollArea className="h-64 rounded-md border p-4" data-testid="scroll-audit-logs">
              <div className="space-y-2">
                {logs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Waiting for audit to begin...</p>
                ) : (
                  logs.map((log) => (
                    <div key={log.id} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <span className="text-xs text-muted-foreground mr-2">
                          [{log.timestamp}]
                        </span>
                        <span>{log.message}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>

          {isComplete && (
            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-900 dark:text-green-100">
                      Compliance Audit Complete
                    </p>
                    <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                      Audit results have been generated and saved.
                    </p>
                  </div>
                </div>
              </div>

              {/* Display Audit Results */}
              {auditResults.length > 0 && (
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-3">Audit Results</h3>
                  <div className="space-y-2">
                    {auditResults.map((result, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                        <span className="text-sm font-medium">{result.principle}</span>
                        <span className="text-sm">
                          {result.status === "pass" && "✅ Pass"}
                          {result.status === "review" && "⚠️ Review"}
                          {result.status === "fail" && "❌ Fail"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
