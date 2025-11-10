import { useState } from "react";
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
import { CheckCircle2, Circle, Upload, FileText } from "lucide-react";

const testingProtocols = [
  {
    id: "govern",
    title: "Govern Function",
    description: "Establish organizational AI governance and oversight",
    steps: [
      { id: "g1", text: "Define AI governance structure and roles", completed: true },
      { id: "g2", text: "Establish risk management policies", completed: true },
      { id: "g3", text: "Document accountability framework", completed: false },
      { id: "g4", text: "Create incident response procedures", completed: false },
    ],
  },
  {
    id: "map",
    title: "Map Function",
    description: "Identify and categorize AI system contexts and risks",
    steps: [
      { id: "m1", text: "Document system purpose and use cases", completed: true },
      { id: "m2", text: "Identify stakeholders and affected populations", completed: false },
      { id: "m3", text: "Map data sources and dependencies", completed: false },
      { id: "m4", text: "Categorize potential risks and impacts", completed: false },
    ],
  },
  {
    id: "measure",
    title: "Measure Function",
    description: "Assess and analyze AI system risks and performance",
    steps: [
      { id: "me1", text: "Conduct bias and fairness testing", completed: false },
      { id: "me2", text: "Evaluate transparency and explainability", completed: false },
      { id: "me3", text: "Assess robustness and security", completed: false },
      { id: "me4", text: "Test privacy protections and data handling", completed: false },
    ],
  },
  {
    id: "manage",
    title: "Manage Function",
    description: "Implement controls and monitor AI system risks",
    steps: [
      { id: "ma1", text: "Deploy risk mitigation controls", completed: false },
      { id: "ma2", text: "Establish monitoring and alerting", completed: false },
      { id: "ma3", text: "Create audit trail and documentation", completed: false },
      { id: "ma4", text: "Plan for continuous improvement", completed: false },
    ],
  },
];

export default function Testing() {
  const { toast } = useToast();
  const [selectedSystem, setSelectedSystem] = useState<string>("");
  const [protocols, setProtocols] = useState(testingProtocols);

  const toggleStep = (protocolId: string, stepId: string) => {
    setProtocols(
      protocols.map((protocol) =>
        protocol.id === protocolId
          ? {
              ...protocol,
              steps: protocol.steps.map((step) =>
                step.id === stepId ? { ...step, completed: !step.completed } : step
              ),
            }
          : protocol
      )
    );
  };

  const getProtocolProgress = (protocolId: string) => {
    const protocol = protocols.find((p) => p.id === protocolId);
    if (!protocol) return 0;
    const completed = protocol.steps.filter((s) => s.completed).length;
    return Math.round((completed / protocol.steps.length) * 100);
  };

  const totalSteps = protocols.reduce((acc, p) => acc + p.steps.length, 0);
  const completedSteps = protocols.reduce(
    (acc, p) => acc + p.steps.filter((s) => s.completed).length,
    0
  );
  const overallProgress = Math.round((completedSteps / totalSteps) * 100);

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
              <SelectItem value="sys-001">Refugee Aid Distribution AI (UNHCR)</SelectItem>
              <SelectItem value="sys-002">Climate Impact Predictor (UNEP)</SelectItem>
              <SelectItem value="sys-003">Peacekeeping Resource Allocator (DPKO)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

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
          const progress = getProtocolProgress(protocol.id);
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
                          <CardTitle className="text-lg">{protocol.title}</CardTitle>
                          <CardDescription className="mt-1">{protocol.description}</CardDescription>
                          <div className="mt-3 space-y-1">
                            <Progress value={progress} className="h-2" />
                            <p className="text-xs text-muted-foreground">
                              {protocol.steps.filter((s) => s.completed).length} of{" "}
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
        className="w-full font-semibold shadow-sm" 
        style={{
          backgroundColor: '#0047AB',
          borderRadius: '8px',
          padding: '0.6rem 1.2rem',
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#003C91'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0047AB'}
        onClick={() => {
          localStorage.setItem('asrbStatus', 'Submitted for Review');
          localStorage.setItem('asrbTimestamp', new Date().toISOString());
          toast({
            title: "ASRB Review Submission",
            description: "ASRB Review submission recorded successfully.",
          });
        }}
        data-testid="button-submit-for-review"
      >
        Submit for ASRB Review
      </Button>
    </div>
  );
}
