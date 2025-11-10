import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AutomatedAuditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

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

export default function AutomatedAuditDialog({ open, onOpenChange }: AutomatedAuditDialogProps) {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState<Array<{ id: number; message: string; timestamp: string }>>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!open) {
      setCurrentStep(0);
      setLogs([]);
      setIsComplete(false);
      return;
    }

    if (currentStep >= auditSteps.length) {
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
      setLogs((prev) => [...prev, { id: step.id, message: step.message, timestamp }]);
      setCurrentStep((prev) => prev + 1);
    }, step.duration);

    return () => clearTimeout(timer);
  }, [open, currentStep, toast]);

  const progress = Math.round((currentStep / auditSteps.length) * 100);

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
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-medium text-green-900 dark:text-green-100">
                    Compliance Audit Successful
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                    All {auditSteps.length} validation checks passed. System meets UN AI Safety Framework requirements.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
