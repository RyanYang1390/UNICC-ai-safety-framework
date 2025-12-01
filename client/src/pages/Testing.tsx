import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, Circle, Upload } from "lucide-react";
import { systemsApi, testingProtocolsApi } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import type { ProtocolStep } from "@shared/schema";

interface Protocol {
  id: string;
  protocolId: string;
  protocolName: string;
  description: string;
  steps: ProtocolStep[];
  status: string;
}

const defaultProtocols: Omit<Protocol, 'id' | 'status'>[] = [
  {
    protocolId: "govern",
    protocolName: "Govern Function",
    description: "Establish organizational AI governance and oversight",
    steps: [
      { id: "g1", text: "Define AI governance structure and roles", completed: false },
      { id: "g2", text: "Establish risk management policies", completed: false },
      { id: "g3", text: "Document accountability framework", completed: false },
      { id: "g4", text: "Create incident response procedures", completed: false },
    ],
  },
  {
    protocolId: "map",
    protocolName: "Map Function",
    description: "Identify and categorize AI system contexts and risks",
    steps: [
      { id: "m1", text: "Document system purpose and use cases", completed: false },
      { id: "m2", text: "Identify stakeholders and affected populations", completed: false },
      { id: "m3", text: "Map data sources and dependencies", completed: false },
      { id: "m4", text: "Categorize potential risks and impacts", completed: false },
    ],
  },
  {
    protocolId: "measure",
    protocolName: "Measure Function",
    description: "Assess and analyze AI system risks and performance",
    steps: [
      { id: "me1", text: "Conduct bias and fairness testing", completed: false },
      { id: "me2", text: "Evaluate transparency and explainability", completed: false },
      { id: "me3", text: "Assess robustness and security", completed: false },
      { id: "me4", text: "Test privacy protections and data handling", completed: false },
    ],
  },
  {
    protocolId: "manage",
    protocolName: "Manage Function",
    description: "Implement controls and monitor AI system risks",
    steps: [
      { id: "ma1", text: "Deploy risk mitigation controls", completed: false },
      { id: "ma2", text: "Establish monitoring and alerting", completed: false },
      { id: "ma3", text: "Create audit trail and documentation", completed: false },
      { id: "ma4", text: "Plan for continuous improvement", completed: false },
    ],
  },
];

/**
 * Testing Protocols Page
 * 
 * Executes NIST AI RMF testing protocols (Govern, Map, Measure, Manage).
 * Users can complete protocol steps and submit for ASRB review.
 * 
 * Step 5: Submit for ASRB Review - Replaces "Export Report" button
 */
export default function Testing() {
  const { toast } = useToast();
  const [selectedSystem, setSelectedSystem] = useState<string>("");
  const [protocols, setProtocols] = useState<Protocol[]>([]);

  const { data: systems = [] } = useQuery({
    queryKey: ["/api/systems"],
    queryFn: systemsApi.getAll,
  });

  const { data: existingProtocols = [], isLoading: protocolsLoading } = useQuery({
    queryKey: ["/api/testing-protocols", selectedSystem],
    queryFn: () => testingProtocolsApi.getProtocols(selectedSystem),
    enabled: !!selectedSystem,
  });

  const createDefaultProtocolsMutation = useMutation({
    mutationFn: async () => {
      const promises = defaultProtocols.map(protocol =>
        testingProtocolsApi.create({
          systemId: selectedSystem,
          protocolName: protocol.protocolName,
          protocolId: protocol.protocolId,
          steps: protocol.steps,
          status: 'not-started',
        })
      );
      return await Promise.all(promises);
    },
    onSuccess: (data) => {
      setProtocols(data);
      queryClient.invalidateQueries({ queryKey: ["/api/testing-protocols", selectedSystem] });
    },
  });

  useEffect(() => {
    if (!selectedSystem) {
      setProtocols([]);
      return;
    }

    if (existingProtocols.length > 0) {
      setProtocols(existingProtocols);
    } else if (!protocolsLoading && !createDefaultProtocolsMutation.isPending && protocols.length === 0) {
      createDefaultProtocolsMutation.mutate();
    }
  }, [selectedSystem, existingProtocols.length, protocolsLoading]);

  const updateProtocolMutation = useMutation({
    mutationFn: async ({ id, steps }: { id: string; steps: ProtocolStep[] }) => {
      const completedSteps = steps.filter(s => s.completed).length;
      const status = completedSteps === 0 ? 'not-started' :
                     completedSteps === steps.length ? 'completed' : 'in-progress';
      
      return testingProtocolsApi.update(id, { steps, status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/testing-protocols", selectedSystem] });
    },
  });

  // Step 5: Submit for ASRB Review - Save status to localStorage
  const submitForReviewMutation = useMutation({
    mutationFn: async () => {
      await systemsApi.update(selectedSystem, { status: 'pending-review' });
      localStorage.setItem('asrbStatus', 'Submitted for Review');
      localStorage.setItem('asrbTimestamp', new Date().toISOString());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/systems"] });
      toast({
        title: "ASRB Review Submission",
        description: "System has been submitted for ASRB review successfully.",
      });
    },
  });

  const toggleStep = (protocolId: string, stepId: string) => {
    const protocol = protocols.find(p => p.id === protocolId);
    if (!protocol) return;

    const updatedSteps = protocol.steps.map(step =>
      step.id === stepId ? { ...step, completed: !step.completed } : step
    );

    setProtocols(protocols.map(p =>
      p.id === protocolId ? { ...p, steps: updatedSteps } : p
    ));

    updateProtocolMutation.mutate({ id: protocolId, steps: updatedSteps });
  };

  const getProtocolProgress = (protocol: Protocol) => {
    const completed = protocol.steps.filter(s => s.completed).length;
    return Math.round((completed / protocol.steps.length) * 100);
  };

  const totalSteps = protocols.reduce((acc, p) => acc + p.steps.length, 0);
  const completedSteps = protocols.reduce(
    (acc, p) => acc + p.steps.filter(s => s.completed).length,
    0
  );
  const overallProgress = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-testing-title">Testing Protocols</h1>
        <p className="text-muted-foreground mt-1">
          Execute NIST AI RMF testing protocols and document evidence
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select AI System</CardTitle>
          <CardDescription>Choose a system to conduct testing protocols</CardDescription>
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

      {!selectedSystem ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              Select an AI system to begin testing protocols
            </p>
          </CardContent>
        </Card>
      ) : protocols.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              Loading testing protocols...
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Overall Progress</CardTitle>
              <CardDescription>
                {completedSteps} of {totalSteps} steps completed
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={overallProgress} className="h-3" />
              <p className="text-sm text-muted-foreground mt-2" data-testid="text-overall-progress">
                {overallProgress}% complete
              </p>
            </CardContent>
          </Card>

          <Accordion type="single" collapsible className="space-y-4">
            {protocols.map((protocol) => {
              const progress = getProtocolProgress(protocol);
              const allComplete = progress === 100;

              return (
                <AccordionItem key={protocol.id} value={protocol.id} className="border rounded-lg">
                  <Card className="border-0">
                    <AccordionTrigger className="hover:no-underline p-0">
                      <CardHeader className="flex-1">
                        <div className="flex items-center justify-between gap-4 w-full">
                          <div className="flex items-start gap-3 flex-1">
                            <div className="mt-1">
                              {allComplete ? (
                                <CheckCircle2 className="h-5 w-5 text-green-600" />
                              ) : (
                                <Circle className="h-5 w-5 text-muted-foreground" />
                              )}
                            </div>
                            <div className="text-left flex-1">
                              <CardTitle className="text-lg">{protocol.protocolName}</CardTitle>
                              <CardDescription className="mt-1">{protocol.description}</CardDescription>
                              <div className="mt-3 space-y-1">
                                <Progress value={progress} className="h-2" />
                                <p className="text-xs text-muted-foreground">
                                  {protocol.steps.filter(s => s.completed).length} of{" "}
                                  {protocol.steps.length} steps completed
                                </p>
                              </div>
                            </div>
                          </div>
                          <Badge variant={allComplete ? "default" : "secondary"}>
                            {progress}%
                          </Badge>
                        </div>
                      </CardHeader>
                    </AccordionTrigger>
                    <AccordionContent>
                      <CardContent className="space-y-3 pt-0">
                        {protocol.steps.map((step) => (
                          <div
                            key={step.id}
                            className="flex items-start gap-3 p-3 rounded-md hover-elevate border"
                          >
                            <Checkbox
                              checked={step.completed}
                              onCheckedChange={() => toggleStep(protocol.id, step.id)}
                              data-testid={`checkbox-step-${step.id}`}
                            />
                            <div className="flex-1 min-w-0">
                              <p
                                className={`text-sm ${step.completed ? "line-through text-muted-foreground" : ""}`}
                              >
                                {step.text}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              data-testid={`button-upload-${step.id}`}
                            >
                              <Upload className="h-4 w-4 mr-2" />
                              Upload Evidence
                            </Button>
                          </div>
                        ))}
                      </CardContent>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              );
            })}
          </Accordion>

          <Button 
            className="w-full" 
            onClick={() => submitForReviewMutation.mutate()}
            disabled={submitForReviewMutation.isPending}
            data-testid="button-submit-for-review"
          >
            {submitForReviewMutation.isPending ? "Submitting..." : "Submit for ASRB Review"}
          </Button>
        </>
      )}
    </div>
  );
}
