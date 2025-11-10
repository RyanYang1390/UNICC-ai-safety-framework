import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import StatusBadge from "@/components/StatusBadge";
import RiskBadge from "@/components/RiskBadge";
import ComplianceIndicator from "@/components/ComplianceIndicator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, XCircle, Clock, Eye } from "lucide-react";

const pendingSystems = [
  {
    id: "sys-001",
    name: "Refugee Aid Distribution AI",
    agencyName: "UNHCR",
    owner: "Maria Santos",
    submittedDate: "2024-01-15",
    riskTier: "tier-3" as const,
    complianceStatus: "review" as const,
    description: "Machine learning system for optimizing humanitarian aid distribution.",
  },
  {
    id: "sys-004",
    name: "Peacekeeping Resource Allocator",
    agencyName: "DPKO",
    owner: "Colonel James Wu",
    submittedDate: "2024-01-14",
    riskTier: "tier-3" as const,
    complianceStatus: "pass" as const,
    description: "AI system for resource allocation in peacekeeping operations.",
  },
  {
    id: "sys-007",
    name: "Election Monitoring Assistant",
    agencyName: "DPA",
    owner: "Dr. Elena Kovač",
    submittedDate: "2024-01-13",
    riskTier: "tier-3" as const,
    complianceStatus: "review" as const,
    description: "Computer vision system for monitoring election processes.",
  },
];

export default function ASRB() {
  const [selectedSystem, setSelectedSystem] = useState<string | null>(null);
  const [reviewComment, setReviewComment] = useState("");
  const [activeTab, setActiveTab] = useState("pending");

  const handleApprove = (systemId: string) => {
    console.log("Approved:", systemId, "Comment:", reviewComment);
    setReviewComment("");
    setSelectedSystem(null);
  };

  const handleReject = (systemId: string) => {
    console.log("Rejected:", systemId, "Comment:", reviewComment);
    setReviewComment("");
    setSelectedSystem(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-asrb-title">ASRB Review Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          AI Safety Review Board - Governance and approval workflows
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Review
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="text-pending-count">8</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting ASRB decision</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Approved This Month
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="text-approved-count">12</div>
            <p className="text-xs text-muted-foreground mt-1">+3 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Rejected This Month
            </CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="text-rejected-count">3</div>
            <p className="text-xs text-muted-foreground mt-1">Requiring revisions</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="pending" data-testid="tab-pending">
            Pending Review ({pendingSystems.length})
          </TabsTrigger>
          <TabsTrigger value="history" data-testid="tab-history">
            Review History
          </TabsTrigger>
        </TabsList>
        <TabsContent value="pending" className="space-y-4 mt-6">
          {pendingSystems.map((system) => (
            <Card key={system.id} data-testid={`card-review-${system.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <CardTitle className="text-lg" data-testid={`text-system-name-${system.id}`}>
                        {system.name}
                      </CardTitle>
                      <RiskBadge riskTier={system.riskTier} showLabel={false} />
                    </div>
                    <CardDescription>
                      {system.agencyName} • Submitted by {system.owner} on {system.submittedDate}
                    </CardDescription>
                  </div>
                  <ComplianceIndicator status={system.complianceStatus} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{system.description}</p>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedSystem(system.id)}
                        data-testid={`button-review-${system.id}`}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Review Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{system.name}</DialogTitle>
                        <DialogDescription>
                          Complete your review and provide a decision
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Agency:</span>
                            <p className="font-medium">{system.agencyName}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Risk Tier:</span>
                            <div className="mt-1">
                              <RiskBadge riskTier={system.riskTier} showLabel={false} />
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Owner:</span>
                            <p className="font-medium">{system.owner}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Compliance Status:</span>
                            <div className="mt-1">
                              <ComplianceIndicator status={system.complianceStatus} />
                            </div>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">
                            Review Comments
                          </label>
                          <Textarea
                            placeholder="Provide detailed feedback on your decision..."
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            rows={4}
                            data-testid={`textarea-comment-${system.id}`}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            className="flex-1"
                            onClick={() => handleReject(system.id)}
                            data-testid={`button-reject-${system.id}`}
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                          <Button
                            className="flex-1"
                            onClick={() => handleApprove(system.id)}
                            data-testid={`button-approve-${system.id}`}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleReject(system.id)}
                    data-testid={`button-quick-reject-${system.id}`}
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleApprove(system.id)}
                    data-testid={`button-quick-approve-${system.id}`}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Review Decisions</CardTitle>
              <CardDescription>Last 30 days of ASRB activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "Climate Impact Predictor",
                    decision: "approved",
                    date: "2024-01-12",
                    reviewer: "Dr. Sarah Chen",
                  },
                  {
                    name: "Child Protection Risk Analyzer",
                    decision: "approved",
                    date: "2024-01-10",
                    reviewer: "Prof. James Wilson",
                  },
                  {
                    name: "Social Media Sentiment Tracker",
                    decision: "rejected",
                    date: "2024-01-08",
                    reviewer: "Dr. Amira Osman",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between pb-3 border-b last:border-0"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Reviewed by {item.reviewer} on {item.date}
                      </p>
                    </div>
                    <StatusBadge status={item.decision as "approved" | "rejected"} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
