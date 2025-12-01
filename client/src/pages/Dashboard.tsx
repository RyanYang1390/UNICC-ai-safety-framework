import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import MetricCard from "@/components/MetricCard";
import SystemCard from "@/components/SystemCard";
import { BarChart3, AlertCircle, ShieldX, FileText, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import RiskBadge from "@/components/RiskBadge";
import FrameworkSelection from "@/components/FrameworkSelection";
import { dashboardApi, systemsApi } from "@/lib/api";
import { Link } from "wouter";
import { queryClient } from "@/lib/queryClient";
import AutomatedAuditDialog from "@/components/AutomatedAuditDialog";
import type { Framework } from "@shared/schema";

/**
 * Dashboard Page
 * 
 * Overview of AI safety testing and compliance status.
 * Displays metrics, risk tier distribution, and provides access to automated audit.
 */
export default function Dashboard() {
  const [auditDialogOpen, setAuditDialogOpen] = useState(false);
  const [hasLocalSystems, setHasLocalSystems] = useState(false);
  const [framework, setFramework] = useState<Framework>("un-framework");

  const { data: metrics } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
    queryFn: dashboardApi.getMetrics,
  });

  const { data: systems = [] } = useQuery({
    queryKey: ["/api/systems"],
    queryFn: systemsApi.getAll,
  });

  useEffect(() => {
    const checkLocalStorage = () => {
      const localSystems = JSON.parse(localStorage.getItem("aiSystems") || "[]");
      setHasLocalSystems(localSystems.length > 0);
    };

    checkLocalStorage();

    const handleSystemRegistered = () => {
      checkLocalStorage();
      queryClient.invalidateQueries({ queryKey: ["/api/systems"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/metrics"] });
    };

    window.addEventListener("aiSystemRegistered", handleSystemRegistered);
    return () => window.removeEventListener("aiSystemRegistered", handleSystemRegistered);
  }, []);

  const tier1Count = systems.filter(s => s.riskTier === 'tier-1').length;
  const tier2Count = systems.filter(s => s.riskTier === 'tier-2').length;
  const tier3Count = systems.filter(s => s.riskTier === 'tier-3').length;
  const tier4Count = systems.filter(s => s.riskTier === 'tier-4').length;
  const totalCount = systems.length;

  const tier1Percent = totalCount > 0 ? Math.round((tier1Count / totalCount) * 100) : 0;
  const tier2Percent = totalCount > 0 ? Math.round((tier2Count / totalCount) * 100) : 0;
  const tier3Percent = totalCount > 0 ? Math.round((tier3Count / totalCount) * 100) : 0;
  const tier4Percent = totalCount > 0 ? Math.round((tier4Count / totalCount) * 100) : 0;

  const needsAttention = systems
    .filter(s => s.status === 'pending-review' || s.status === 'draft' && s.riskTier === 'tier-3')
    .slice(0, 3);

  const showAuditCard = systems.length > 0 || hasLocalSystems;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of AI safety testing and compliance status
        </p>
      </div>

      {/* Step 0: Framework Selection */}
      <FrameworkSelection onFrameworkSelected={setFramework} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Systems"
          value={metrics?.totalSystems || 0}
          icon={BarChart3}
          description="AI systems registered"
        />
        <MetricCard
          title="Pending Review"
          value={metrics?.pendingReview || 0}
          icon={FileText}
          description="Awaiting ASRB approval"
        />
        <MetricCard
          title="Tier 3 Systems"
          value={metrics?.tier3Systems || 0}
          icon={AlertCircle}
          description="High impact systems"
        />
        <MetricCard
          title="Tier 4 Systems"
          value={metrics?.tier4Systems || 0}
          icon={ShieldX}
          description="Prohibited systems"
        />
      </div>

      {showAuditCard && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5 text-primary" />
              Automated Compliance Audit
            </CardTitle>
            <CardDescription>
              Run comprehensive AI safety and compliance checks on your registered systems
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">
                  Validate NIST AI RMF controls, data governance, bias metrics, and compliance documentation
                </p>
                <p className="text-xs text-muted-foreground">
                  Estimated time: 6-8 seconds
                </p>
              </div>
              <Button 
                size="lg" 
                onClick={() => setAuditDialogOpen(true)}
                data-testid="button-launch-audit"
              >
                <Play className="h-4 w-4 mr-2" />
                Launch Audit
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Risk Tier Distribution</CardTitle>
            <CardDescription>AI systems by tier classification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RiskBadge riskTier="tier-1" showLabel={false} />
                <span className="text-sm font-medium">Tier 1 – Low Impact</span>
              </div>
              <span className="text-sm text-muted-foreground">{tier1Count} systems ({tier1Percent}%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RiskBadge riskTier="tier-2" showLabel={false} />
                <span className="text-sm font-medium">Tier 2 – Moderate Impact</span>
              </div>
              <span className="text-sm text-muted-foreground">{tier2Count} systems ({tier2Percent}%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RiskBadge riskTier="tier-3" showLabel={false} />
                <span className="text-sm font-medium">Tier 3 – High Impact</span>
              </div>
              <span className="text-sm text-muted-foreground">{tier3Count} systems ({tier3Percent}%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RiskBadge riskTier="tier-4" showLabel={false} />
                <span className="text-sm font-medium">Tier 4 – Prohibited (Unacceptable Risk)</span>
              </div>
              <span className="text-sm text-muted-foreground">{tier4Count} systems ({tier4Percent}%)</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system updates</CardDescription>
          </CardHeader>
          <CardContent>
            {systems.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No activity yet. Register your first AI system to get started.
              </p>
            ) : (
              <div className="space-y-4">
                {systems.slice(0, 4).map((system) => (
                  <div key={system.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{system.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {system.agencyName} • Updated {new Date(system.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <RiskBadge riskTier={system.riskTier as any} showLabel={false} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {needsAttention.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Systems Requiring Attention</h2>
            <Link href="/systems">
              <Button variant="outline" size="sm" data-testid="button-view-all">
                View All
              </Button>
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {needsAttention.map((system) => (
              <SystemCard
                key={system.id}
                id={system.id}
                name={system.name}
                description={system.description}
                agencyName={system.agencyName}
                status={system.status as any}
                riskTier={system.riskTier as any}
                owner={system.owner}
                updatedAt={new Date(system.updatedAt).toLocaleDateString()}
                onView={() => console.log('View system', system.id)}
                onEdit={() => console.log('Edit system', system.id)}
                onDelete={() => console.log('Delete system', system.id)}
              />
            ))}
          </div>
        </div>
      )}

      <AutomatedAuditDialog 
        open={auditDialogOpen} 
        onOpenChange={setAuditDialogOpen} 
      />
    </div>
  );
}
