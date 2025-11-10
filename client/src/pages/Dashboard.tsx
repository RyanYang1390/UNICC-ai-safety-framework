import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import MetricCard from "@/components/MetricCard";
import SystemCard from "@/components/SystemCard";
import { BarChart3, AlertCircle, CheckCircle, FileText, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of AI safety testing and compliance status
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Systems"
          value={42}
          icon={BarChart3}
          description="AI systems registered"
          trend={{ value: 12, isPositive: true }}
        />
        <MetricCard
          title="Pending Review"
          value={8}
          icon={FileText}
          description="Awaiting ASRB approval"
        />
        <MetricCard
          title="High Risk Systems"
          value={15}
          icon={AlertCircle}
          description="Requiring enhanced oversight"
          trend={{ value: 5, isPositive: false }}
        />
        <MetricCard
          title="Compliance Rate"
          value="94%"
          icon={CheckCircle}
          description="Meeting ISO 42001 standards"
          trend={{ value: 3, isPositive: true }}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Risk Distribution</CardTitle>
            <CardDescription>AI systems by risk classification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">High Risk</span>
                <span className="text-sm text-muted-foreground">15 systems (36%)</span>
              </div>
              <Progress value={36} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Limited Risk</span>
                <span className="text-sm text-muted-foreground">18 systems (43%)</span>
              </div>
              <Progress value={43} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Minimal Risk</span>
                <span className="text-sm text-muted-foreground">9 systems (21%)</span>
              </div>
              <Progress value={21} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system updates and reviews</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-3 border-b">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Refugee Aid Distribution AI</p>
                  <p className="text-xs text-muted-foreground">Approved by ASRB - 2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-3 border-b">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/10 text-orange-600">
                  <AlertCircle className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Peacekeeping Resource Allocator</p>
                  <p className="text-xs text-muted-foreground">Risk assessment completed - 5 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-3 border-b">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Climate Impact Predictor</p>
                  <p className="text-xs text-muted-foreground">Testing protocols initiated - 1 day ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Document Translation Bot</p>
                  <p className="text-xs text-muted-foreground">Successfully deployed - 3 days ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Systems Requiring Attention</h2>
          <Button variant="outline" size="sm" data-testid="button-view-all">
            View All
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <SystemCard
            id="sys-001"
            name="Refugee Aid Distribution AI"
            description="Machine learning system for optimizing humanitarian aid distribution in refugee camps based on demographic and needs assessment data."
            agencyName="UNHCR"
            status="pending-review"
            riskLevel="high-risk"
            owner="Maria Santos"
            updatedAt="2 hours ago"
            onView={() => console.log('View system')}
            onEdit={() => console.log('Edit system')}
            onDelete={() => console.log('Delete system')}
          />
          <SystemCard
            id="sys-002"
            name="Peacekeeping Resource Allocator"
            description="AI system for resource allocation and logistics optimization in peacekeeping operations."
            agencyName="DPKO"
            status="in-testing"
            riskLevel="high-risk"
            owner="Colonel James Wu"
            updatedAt="5 hours ago"
            onView={() => console.log('View system')}
            onEdit={() => console.log('Edit system')}
            onDelete={() => console.log('Delete system')}
          />
          <SystemCard
            id="sys-003"
            name="Disinformation Detection System"
            description="NLP model for detecting and flagging potential disinformation in social media during crises."
            agencyName="DGC"
            status="draft"
            riskLevel="high-risk"
            owner="Dr. Amira Osman"
            updatedAt="1 day ago"
            onView={() => console.log('View system')}
            onEdit={() => console.log('Edit system')}
            onDelete={() => console.log('Delete system')}
          />
        </div>
      </div>
    </div>
  );
}
