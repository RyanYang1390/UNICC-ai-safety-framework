import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import RiskBadge from "@/components/RiskBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ShieldCheck, Scale, Eye, Lock, Cpu, UserCheck, FileCheck } from "lucide-react";

const trustworthyAICharacteristics = [
  { name: "Fairness", icon: Scale, key: "fairness" as const },
  { name: "Transparency", icon: Eye, key: "transparency" as const },
  { name: "Accountability", icon: UserCheck, key: "accountability" as const },
  { name: "Robustness", icon: ShieldCheck, key: "robustness" as const },
  { name: "Security", icon: Lock, key: "security" as const },
  { name: "Privacy", icon: FileCheck, key: "privacy" as const },
  { name: "Explainability", icon: Cpu, key: "explainability" as const },
];

type ScoreKey = "fairness" | "transparency" | "accountability" | "robustness" | "security" | "privacy" | "explainability";

export default function RiskAssessment() {
  const [selectedSystem, setSelectedSystem] = useState<string>("");
  const [scores, setScores] = useState<Record<ScoreKey, number>>({
    fairness: 75,
    transparency: 82,
    accountability: 68,
    robustness: 90,
    security: 85,
    privacy: 78,
    explainability: 70,
  });

  const averageScore = Math.round(
    Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length
  );

  const getRiskLevel = (score: number): "high-risk" | "limited-risk" | "minimal-risk" => {
    if (score < 60) return "high-risk";
    if (score < 80) return "limited-risk";
    return "minimal-risk";
  };

  const updateScore = (key: ScoreKey, value: number[]) => {
    setScores({ ...scores, [key]: value[0] });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-risk-assessment-title">Risk Assessment</h1>
        <p className="text-muted-foreground mt-1">
          Evaluate AI systems against NIST Trustworthy AI characteristics
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select AI System</CardTitle>
          <CardDescription>Choose a system to assess or continue an existing assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedSystem} onValueChange={setSelectedSystem}>
            <SelectTrigger data-testid="select-system">
              <SelectValue placeholder="Select an AI system..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sys-001">Refugee Aid Distribution AI (UNHCR)</SelectItem>
              <SelectItem value="sys-002">Climate Impact Predictor (UNEP)</SelectItem>
              <SelectItem value="sys-003">Document Translation Bot (UNICC)</SelectItem>
              <SelectItem value="sys-004">Peacekeeping Resource Allocator (DPKO)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Trustworthy AI Characteristics Assessment</CardTitle>
              <CardDescription>
                Evaluate each characteristic on a scale of 0-100 based on testing and documentation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {trustworthyAICharacteristics.map(({ name, icon: Icon, key }) => (
                <div key={name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{name}</span>
                    </div>
                    <span className="text-sm font-semibold tabular-nums" data-testid={`text-score-${key}`}>
                      {scores[key]}/100
                    </span>
                  </div>
                  <Slider
                    value={[scores[key]]}
                    onValueChange={(value) => updateScore(key, value)}
                    max={100}
                    step={1}
                    data-testid={`slider-${key}`}
                  />
                  <Progress value={scores[key]} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button variant="outline" className="flex-1" data-testid="button-save-draft">
              Save Draft
            </Button>
            <Button className="flex-1" data-testid="button-submit-assessment">
              Submit Assessment
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Overall Risk Classification</CardTitle>
              <CardDescription>Based on assessment scores</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center py-6">
                <div className="text-center space-y-4">
                  <div className="text-5xl font-bold tabular-nums" data-testid="text-average-score">
                    {averageScore}
                  </div>
                  <div className="text-sm text-muted-foreground">Average Score</div>
                  <RiskBadge riskLevel={getRiskLevel(averageScore)} />
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Compliance Level:</span>
                  <span className="font-medium">ISO 42001</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Framework:</span>
                  <span className="font-medium">NIST AI RMF</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Regulation:</span>
                  <span className="font-medium">EU AI Act</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assessment Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                <strong className="text-foreground">80-100:</strong> Excellent compliance with minimal risk
              </p>
              <p>
                <strong className="text-foreground">60-79:</strong> Acceptable with some limitations
              </p>
              <p>
                <strong className="text-foreground">Below 60:</strong> High risk requiring immediate attention
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
