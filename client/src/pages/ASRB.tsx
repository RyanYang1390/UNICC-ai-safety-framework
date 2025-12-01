import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import StatusBadge from "@/components/StatusBadge";
import RiskBadge from "@/components/RiskBadge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, XCircle, Clock, Eye } from "lucide-react";
import { asrbApi, systemsApi } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

/**
 * ASRB Review Dashboard
 * 
 * AI Safety Review Board - Governance and approval workflows.
 * Reviewers can approve or reject systems pending review.
 * Review decisions are saved to localStorage and API.
 */
export default function ASRB() {
  const { toast } = useToast();
  const [selectedSystem, setSelectedSystem] = useState<string | null>(null);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewerName, setReviewerName] = useState("");
  const [activeTab, setActiveTab] = useState("pending");
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: pendingSystems = [], isLoading: pendingLoading, isError: pendingError } = useQuery({
    queryKey: ["/api/asrb-reviews/pending"],
    queryFn: asrbApi.getPendingReviews,
  });

  const { data: allSystems = [], isLoading: systemsLoading, isError: systemsError } = useQuery({
    queryKey: ["/api/systems"],
    queryFn: systemsApi.getAll,
  });

  const { data: reviewHistory = [], isLoading: historyLoading, isError: historyError } = useQuery({
    queryKey: ["/api/asrb-reviews/history"],
    queryFn: asrbApi.getReviewHistory,
  });

  const { data: reviewStats, isLoading: statsLoading, isError: statsError } = useQuery({
    queryKey: ["/api/asrb-reviews/stats"],
    queryFn: asrbApi.getReviewStats,
  });

  // Save ASRB review decision to localStorage
  const reviewMutation = useMutation({
    mutationFn: async ({ systemId, decision }: { systemId: string; decision: string }) => {
      const reviewData = {
        systemId,
        reviewerName: reviewerName || "Anonymous Reviewer",
        decision,
        comments: reviewComment,
        timestamp: new Date().toISOString(),
      };
      
      // Save to localStorage
      localStorage.setItem('asrbStatus', decision === 'approved' ? 'Approved' : 'Rejected');
      localStorage.setItem('asrbDecision', decision);
      if (reviewComment) {
        localStorage.setItem('asrbComments', reviewComment);
      }
      
      return asrbApi.createReview({
        systemId,
        reviewerName: reviewerName || "Anonymous Reviewer",
        decision,
        comments: reviewComment,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/asrb-reviews/pending"] });
      queryClient.invalidateQueries({ queryKey: ["/api/asrb-reviews/history"] });
      queryClient.invalidateQueries({ queryKey: ["/api/asrb-reviews/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/systems"] });
      setReviewComment("");
      setReviewerName("");
      setSelectedSystem(null);
      setDialogOpen(false);
      toast({
        title: "Review Submitted",
        description: "Your review has been submitted successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Review Failed",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleApprove = (systemId: string) => {
    reviewMutation.mutate({ systemId, decision: "approved" });
  };

  const handleReject = (systemId: string) => {
    reviewMutation.mutate({ systemId, decision: "rejected" });
  };

  const pendingCount = pendingSystems.length;
  const approvedCount = reviewStats?.approved || 0;
  const rejectedCount = reviewStats?.rejected || 0;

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
            {pendingLoading ? (
              <>
                <div className="text-2xl font-semibold" data-testid="text-pending-count">—</div>
                <p className="text-xs text-muted-foreground mt-1">Loading...</p>
              </>
            ) : pendingError ? (
              <>
                <div className="text-2xl font-semibold" data-testid="text-pending-count">—</div>
                <p className="text-xs text-destructive mt-1">Failed to load</p>
              </>
            ) : (
              <>
                <div className="text-2xl font-semibold" data-testid="text-pending-count">{pendingCount}</div>
                <p className="text-xs text-muted-foreground mt-1">Awaiting ASRB decision</p>
              </>
            )}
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
            {statsLoading ? (
              <>
                <div className="text-2xl font-semibold" data-testid="text-approved-count">—</div>
                <p className="text-xs text-muted-foreground mt-1">Loading...</p>
              </>
            ) : statsError ? (
              <>
                <div className="text-2xl font-semibold" data-testid="text-approved-count">—</div>
                <p className="text-xs text-destructive mt-1">Failed to load</p>
              </>
            ) : (
              <>
                <div className="text-2xl font-semibold" data-testid="text-approved-count">{approvedCount}</div>
                <p className="text-xs text-muted-foreground mt-1">Systems approved</p>
              </>
            )}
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
            {statsLoading ? (
              <>
                <div className="text-2xl font-semibold" data-testid="text-rejected-count">—</div>
                <p className="text-xs text-muted-foreground mt-1">Loading...</p>
              </>
            ) : statsError ? (
              <>
                <div className="text-2xl font-semibold" data-testid="text-rejected-count">—</div>
                <p className="text-xs text-destructive mt-1">Failed to load</p>
              </>
            ) : (
              <>
                <div className="text-2xl font-semibold" data-testid="text-rejected-count">{rejectedCount}</div>
                <p className="text-xs text-muted-foreground mt-1">Requiring revisions</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="pending" data-testid="tab-pending">
            Pending Review ({pendingCount})
          </TabsTrigger>
          <TabsTrigger value="history" data-testid="tab-history">
            Review History
          </TabsTrigger>
        </TabsList>
        <TabsContent value="pending" className="space-y-4 mt-6">
          {pendingLoading ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  Loading pending systems...
                </p>
              </CardContent>
            </Card>
          ) : pendingError ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  Failed to load pending systems. Please refresh the page.
                </p>
              </CardContent>
            </Card>
          ) : pendingSystems.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  No systems pending review
                </p>
              </CardContent>
            </Card>
          ) : (
            pendingSystems.map((system) => (
              <Card key={system.id} data-testid={`card-review-${system.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <CardTitle className="text-lg" data-testid={`text-system-name-${system.id}`}>
                          {system.name}
                        </CardTitle>
                        <RiskBadge riskTier={system.riskTier as any} showLabel={false} />
                      </div>
                      <CardDescription>
                        {system.agencyName} • Owner: {system.owner}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{system.description}</p>
                  <div className="flex gap-2">
                    <Dialog open={dialogOpen && selectedSystem === system.id} onOpenChange={(open) => {
                      setDialogOpen(open);
                      if (open) setSelectedSystem(system.id);
                      else setSelectedSystem(null);
                    }}>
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
                                <RiskBadge riskTier={system.riskTier as any} showLabel={false} />
                              </div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Owner:</span>
                              <p className="font-medium">{system.owner}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Status:</span>
                              <div className="mt-1">
                                <StatusBadge status={system.status as any} />
                              </div>
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="reviewerName">Reviewer Name</Label>
                            <Input
                              id="reviewerName"
                              placeholder="Your name"
                              value={reviewerName}
                              onChange={(e) => setReviewerName(e.target.value)}
                              data-testid="input-reviewer-name"
                            />
                          </div>
                          <div>
                            <Label htmlFor="reviewComment">Review Comments</Label>
                            <Textarea
                              id="reviewComment"
                              placeholder="Provide detailed feedback on your decision..."
                              value={reviewComment}
                              onChange={(e) => setReviewComment(e.target.value)}
                              rows={4}
                              data-testid={`textarea-comment-${system.id}`}
                            />
                          </div>
                        </div>
                        <DialogFooter className="gap-2">
                          <Button
                            variant="outline"
                            onClick={() => handleReject(system.id)}
                            disabled={reviewMutation.isPending}
                            data-testid={`button-reject-${system.id}`}
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            {reviewMutation.isPending ? "Submitting..." : "Reject"}
                          </Button>
                          <Button
                            onClick={() => handleApprove(system.id)}
                            disabled={reviewMutation.isPending}
                            data-testid={`button-approve-${system.id}`}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            {reviewMutation.isPending ? "Submitting..." : "Approve"}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Review Decisions</CardTitle>
              <CardDescription>All ASRB review decisions</CardDescription>
            </CardHeader>
            <CardContent>
              {historyLoading || systemsLoading ? (
                <div className="text-center py-8 text-muted-foreground">
                  Loading review history...
                </div>
              ) : historyError || systemsError ? (
                <div className="text-center py-8 text-muted-foreground">
                  Failed to load review history. Please refresh the page.
                </div>
              ) : reviewHistory.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No review history available yet
                </div>
              ) : (
                <div className="space-y-4">
                  {reviewHistory.map((review) => {
                    const system = allSystems.find(s => s.id === review.systemId);
                    return (
                      <div
                        key={review.id}
                        className="flex items-center justify-between pb-3 border-b last:border-0"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{system?.name || 'Unknown System'}</p>
                          <p className="text-xs text-muted-foreground">
                            {system?.agencyName && `${system.agencyName} • `}
                            Reviewed by {review.reviewerName} on {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                          {review.comments && (
                            <p className="text-xs text-muted-foreground mt-1 italic">
                              &quot;{review.comments}&quot;
                            </p>
                          )}
                        </div>
                        <StatusBadge status={review.decision as any} />
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
