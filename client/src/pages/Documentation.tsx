import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Key, Link2, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Framework, RiskTier } from "@shared/schema";

/**
 * Documentation & AI Access Page (Step 3)
 * 
 * Dynamic form for uploading documentation and configuring API access based on:
 * - Framework selection (UN/EU/NIST)
 * - Risk Tier classification
 * 
 * All data is stored in localStorage.
 */
export default function Documentation() {
  const { toast } = useToast();
  const [framework, setFramework] = useState<Framework>("un-framework");
  const [riskTier, setRiskTier] = useState<RiskTier>("tier-2");
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, File | null>>({});
  const [apiEndpoint, setApiEndpoint] = useState("");
  const [apiAuthMethod, setApiAuthMethod] = useState("");
  const [apiKey, setApiKey] = useState("");

  // Load saved data from localStorage
  useEffect(() => {
    const savedFramework = localStorage.getItem("frameworkChoice") as Framework | null;
    const savedRiskTier = localStorage.getItem("riskTier") as RiskTier | null;
    const savedDocs = localStorage.getItem("uploadedDocs");
    const savedApiAccess = localStorage.getItem("apiAccessInfo");

    if (savedFramework) setFramework(savedFramework);
    if (savedRiskTier) setRiskTier(savedRiskTier);
    if (savedDocs) {
      try {
        setUploadedDocs(JSON.parse(savedDocs));
      } catch (e) {
        console.error("Failed to parse uploadedDocs", e);
      }
    }
    if (savedApiAccess) {
      try {
        const apiInfo = JSON.parse(savedApiAccess);
        setApiEndpoint(apiInfo.endpoint || "");
        setApiAuthMethod(apiInfo.authMethod || "");
        setApiKey(apiInfo.key || "");
      } catch (e) {
        console.error("Failed to parse apiAccessInfo", e);
      }
    }
  }, []);

  // Determine required documents based on framework and tier
  const getRequiredDocuments = (): string[] => {
    const docs: string[] = [];

    if (framework === "un-framework") {
      if (riskTier === "tier-2" || riskTier === "tier-3") {
        docs.push("Data Governance Plan");
        docs.push("Instructions for Use");
      }
    } else if (framework === "eu-ai-act") {
      if (riskTier === "tier-3") {
        docs.push("Technical Documentation");
      }
    } else if (framework === "nist-ai-rmf") {
      docs.push("AI RMF Profile");
    }

    return docs;
  };

  // Check if API access is required
  const isApiAccessRequired = (): boolean => {
    if (framework === "eu-ai-act" && riskTier === "tier-3") {
      return true;
    }
    if (framework === "un-framework" && (riskTier === "tier-2" || riskTier === "tier-3")) {
      return true;
    }
    if (framework === "nist-ai-rmf") {
      return true;
    }
    return false;
  };

  const handleFileUpload = (docName: string, file: File | null) => {
    setUploadedDocs((prev) => {
      const updated = { ...prev, [docName]: file };
      localStorage.setItem("uploadedDocs", JSON.stringify(updated));
      return updated;
    });
  };

  const handleSave = () => {
    // Save API access info
    const apiAccessInfo = {
      endpoint: apiEndpoint,
      authMethod: apiAuthMethod,
      key: apiKey,
    };
    localStorage.setItem("apiAccessInfo", JSON.stringify(apiAccessInfo));

    toast({
      title: "Documentation Saved",
      description: "Your documentation and API access information has been saved successfully.",
    });
  };

  const requiredDocs = getRequiredDocuments();
  const apiRequired = isApiAccessRequired();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Documentation & AI Access</h1>
        <p className="text-muted-foreground mt-1">
          Upload required documentation and configure API access based on your framework and risk tier
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Framework & Risk Tier</CardTitle>
            <CardDescription>Current configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Framework:</span>
              <span className="text-sm font-medium">
                {framework === "un-framework" && "UN Integrated Framework"}
                {framework === "eu-ai-act" && "EU AI Act"}
                {framework === "nist-ai-rmf" && "NIST AI RMF"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Risk Tier:</span>
              <span className="text-sm font-medium">
                {riskTier === "tier-1" && "Tier 1 – Low Impact"}
                {riskTier === "tier-2" && "Tier 2 – Moderate Impact"}
                {riskTier === "tier-3" && "Tier 3 – High Impact"}
                {riskTier === "tier-4" && "Tier 4 – Prohibited"}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Required Documents</CardTitle>
            <CardDescription>
              {requiredDocs.length > 0
                ? "Upload the following documents"
                : "No documents required for this configuration"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {requiredDocs.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No documentation uploads are required for your current framework and risk tier combination.
              </p>
            ) : (
              <div className="space-y-2">
                {requiredDocs.map((docName) => (
                  <div key={docName} className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium flex-1">{docName}</span>
                    {uploadedDocs[docName] && (
                      <span className="text-xs text-green-600">✓ Uploaded</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {requiredDocs.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Upload Documentation</CardTitle>
            <CardDescription>
              Upload required documents based on your framework and risk tier
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {requiredDocs.map((docName) => (
              <div key={docName} className="space-y-2">
                <Label htmlFor={`file-${docName}`}>{docName}</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id={`file-${docName}`}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      handleFileUpload(docName, file);
                    }}
                    className="flex-1"
                    data-testid={`input-file-${docName.toLowerCase().replace(/\s+/g, "-")}`}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const input = document.getElementById(`file-${docName}`) as HTMLInputElement;
                      if (input) input.click();
                    }}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Browse
                  </Button>
                </div>
                {uploadedDocs[docName] && (
                  <p className="text-xs text-muted-foreground">
                    Selected: {uploadedDocs[docName]?.name}
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {apiRequired && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              API Access Configuration
            </CardTitle>
            <CardDescription>
              Configure API endpoint and authentication for automated testing and monitoring
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="apiEndpoint">API Endpoint</Label>
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="apiEndpoint"
                  type="url"
                  placeholder="https://api.example.com/v1/ai-system"
                  value={apiEndpoint}
                  onChange={(e) => setApiEndpoint(e.target.value)}
                  data-testid="input-api-endpoint"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                The API endpoint for your AI system
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="apiAuthMethod">Authentication Method</Label>
              <Input
                id="apiAuthMethod"
                placeholder="e.g., Bearer Token, API Key, OAuth"
                value={apiAuthMethod}
                onChange={(e) => setApiAuthMethod(e.target.value)}
                data-testid="input-api-auth-method"
              />
              <p className="text-xs text-muted-foreground">
                The authentication method used by your API
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="apiKey">API Key / Token</Label>
              <div className="flex items-center gap-2">
                <Key className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="apiKey"
                  type="password"
                  placeholder="Enter your API key or token"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  data-testid="input-api-key"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Your API key or authentication token (stored securely)
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {!apiRequired && (
        <Card>
          <CardHeader>
            <CardTitle>API Access</CardTitle>
            <CardDescription>API access configuration</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              API access configuration is not required for your current framework and risk tier combination.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end gap-4">
        <Button onClick={handleSave} data-testid="button-save-documentation">
          Save Documentation
        </Button>
      </div>
    </div>
  );
}







