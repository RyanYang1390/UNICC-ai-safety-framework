import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity, AlertCircle, CheckCircle2, Clock, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

/**
 * Monitoring Dashboard (Optional Step 7)
 * 
 * Displays:
 * - System Status: Online/Offline
 * - Last Evaluated: timestamp
 * - Alerts: count
 * - Button: "Trigger Re-evaluation" → returns to Step 4 (Automated Audit)
 */
export default function Monitoring() {
  const { toast } = useToast();
  const [systemStatus, setSystemStatus] = useState<"online" | "offline">("online");
  const [lastEvaluated, setLastEvaluated] = useState<string | null>(null);
  const [alertCount, setAlertCount] = useState(0);
  const [isReEvaluating, setIsReEvaluating] = useState(false);

  // Load monitoring data from localStorage
  useEffect(() => {
    const savedStatus = localStorage.getItem("systemStatus");
    const savedLastEvaluated = localStorage.getItem("lastEvaluated");
    const savedAlerts = localStorage.getItem("alertCount");

    if (savedStatus) {
      setSystemStatus(savedStatus as "online" | "offline");
    }
    if (savedLastEvaluated) {
      setLastEvaluated(savedLastEvaluated);
    }
    if (savedAlerts) {
      setAlertCount(parseInt(savedAlerts, 10));
    } else {
      // Initialize with mock alert count
      const mockAlerts = Math.floor(Math.random() * 5);
      setAlertCount(mockAlerts);
      localStorage.setItem("alertCount", mockAlerts.toString());
    }

    // Check if audit results exist to determine last evaluated time
    const auditResults = localStorage.getItem("auditResults");
    if (auditResults && !savedLastEvaluated) {
      const timestamp = new Date().toISOString();
      setLastEvaluated(timestamp);
      localStorage.setItem("lastEvaluated", timestamp);
    }
  }, []);

  const handleReEvaluation = () => {
    setIsReEvaluating(true);
    
    // Simulate re-evaluation process
    setTimeout(() => {
      const timestamp = new Date().toISOString();
      setLastEvaluated(timestamp);
      localStorage.setItem("lastEvaluated", timestamp);
      
      // Update system status
      setSystemStatus("online");
      localStorage.setItem("systemStatus", "online");
      
      // Generate new alert count
      const newAlerts = Math.floor(Math.random() * 5);
      setAlertCount(newAlerts);
      localStorage.setItem("alertCount", newAlerts.toString());
      
      setIsReEvaluating(false);
      
      toast({
        title: "Re-evaluation Complete",
        description: "System has been re-evaluated successfully. Navigate to Dashboard to run automated audit.",
      });
    }, 2000);
  };

  const formatTimestamp = (timestamp: string | null): string => {
    if (!timestamp) return "Never";
    try {
      return new Date(timestamp).toLocaleString();
    } catch {
      return "Invalid date";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Monitoring Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          System status, evaluation history, and alerts
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              System Status
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {systemStatus === "online" ? (
                <>
                  <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-2xl font-semibold">Online</span>
                </>
              ) : (
                <>
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="text-2xl font-semibold">Offline</span>
                </>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {systemStatus === "online"
                ? "System is operational"
                : "System is currently offline"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Last Evaluated
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">
              {lastEvaluated ? (
                <span className="text-sm">{formatTimestamp(lastEvaluated)}</span>
              ) : (
                "Never"
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Last automated compliance audit
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Alerts
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{alertCount}</div>
            <p className="text-xs text-muted-foreground mt-2">
              {alertCount === 0
                ? "No active alerts"
                : `${alertCount} active alert${alertCount > 1 ? "s" : ""}`}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System Monitoring</CardTitle>
          <CardDescription>
            Monitor system status and trigger re-evaluation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div
                className={`h-3 w-3 rounded-full ${
                  systemStatus === "online" ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <div>
                <p className="font-medium">System Status</p>
                <p className="text-sm text-muted-foreground">
                  {systemStatus === "online"
                    ? "System is online and operational"
                    : "System is offline or unavailable"}
                </p>
              </div>
            </div>
            <Badge variant={systemStatus === "online" ? "default" : "destructive"}>
              {systemStatus === "online" ? "Online" : "Offline"}
            </Badge>
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p className="font-medium">Last Evaluated</p>
              <p className="text-sm text-muted-foreground">
                {formatTimestamp(lastEvaluated)}
              </p>
            </div>
            {lastEvaluated && (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            )}
          </div>

          {alertCount > 0 && (
            <div className="flex items-center justify-between p-4 border border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="font-medium">Active Alerts</p>
                  <p className="text-sm text-muted-foreground">
                    {alertCount} alert{alertCount > 1 ? "s" : ""} require attention
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="border-yellow-600 text-yellow-600">
                {alertCount}
              </Badge>
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <Button
              onClick={handleReEvaluation}
              disabled={isReEvaluating}
              className="flex-1"
              data-testid="button-trigger-reevaluation"
            >
              {isReEvaluating ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Re-evaluating...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Trigger Re-evaluation
                </>
              )}
            </Button>
            <Link href="/">
              <Button variant="outline" data-testid="button-go-to-dashboard">
                Go to Dashboard
              </Button>
            </Link>
          </div>

          <div className="mt-4 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> Re-evaluation will update the system status and last evaluated timestamp.
              To run a full automated compliance audit, navigate to the Dashboard and click "Launch Audit".
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}







