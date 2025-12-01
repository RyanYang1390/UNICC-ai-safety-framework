import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShieldCheck, Globe, FileText } from "lucide-react";
import type { Framework } from "@shared/schema";

interface FrameworkSelectionProps {
  onFrameworkSelected: (framework: Framework) => void;
}

/**
 * Framework Selection Component (Step 0)
 * 
 * Allows users to select their compliance framework:
 * - UN Integrated Framework (default)
 * - EU AI Act
 * - NIST AI RMF
 * 
 * Selection is saved to localStorage and persists across sessions.
 */
export default function FrameworkSelection({ onFrameworkSelected }: FrameworkSelectionProps) {
  const [selectedFramework, setSelectedFramework] = useState<Framework>("un-framework");

  // Load saved framework from localStorage on mount
  useEffect(() => {
    const savedFramework = localStorage.getItem("frameworkChoice") as Framework | null;
    if (savedFramework && ["un-framework", "eu-ai-act", "nist-ai-rmf"].includes(savedFramework)) {
      setSelectedFramework(savedFramework);
      onFrameworkSelected(savedFramework);
    }
  }, [onFrameworkSelected]);

  const handleFrameworkChange = (value: Framework) => {
    setSelectedFramework(value);
    localStorage.setItem("frameworkChoice", value);
    onFrameworkSelected(value);
  };

  const frameworks = [
    {
      value: "un-framework" as Framework,
      label: "UN Integrated Framework",
      description: "Tier-based risk classification system for UN agencies",
      icon: Globe,
      color: "#0047AB",
    },
    {
      value: "eu-ai-act" as Framework,
      label: "EU AI Act",
      description: "High-risk AI system compliance requirements",
      icon: FileText,
      color: "#003399",
    },
    {
      value: "nist-ai-rmf" as Framework,
      label: "NIST AI RMF",
      description: "Risk Management Framework with Govern, Map, Measure, Manage phases",
      icon: ShieldCheck,
      color: "#0066CC",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Compliance Framework</CardTitle>
        <CardDescription>
          Choose the framework you will use for AI safety compliance testing
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Select value={selectedFramework} onValueChange={handleFrameworkChange}>
          <SelectTrigger className="w-full" data-testid="select-framework">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {frameworks.map((framework) => (
              <SelectItem key={framework.value} value={framework.value}>
                <div className="flex items-center gap-2">
                  <framework.icon className="h-4 w-4" />
                  {framework.label}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="mt-4 space-y-3">
          {frameworks.map((framework) => (
            <div
              key={framework.value}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedFramework === framework.value
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className="p-2 rounded-md"
                  style={{ backgroundColor: `${framework.color}20` }}
                >
                  <framework.icon
                    className="h-5 w-5"
                    style={{ color: framework.color }}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{framework.label}</h3>
                    {selectedFramework === framework.value && (
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {framework.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}







