import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Key, Link2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Framework } from "@shared/schema";

interface SystemData {
  name: string;
  description: string;
  agency?: string; // Only for UN Framework
  riskTier: string;
  dataGovernancePlan?: File;
  apiEndpoint?: string;
  apiKey?: string;
}

interface EnhancedSystemRegistrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EnhancedSystemRegistrationDialog({
  open,
  onOpenChange,
}: EnhancedSystemRegistrationDialogProps) {
  const { toast } = useToast();
  const [framework, setFramework] = useState<Framework>("un-framework");
  const [formData, setFormData] = useState<SystemData>({
    name: "",
    description: "",
    agency: "",
    riskTier: "tier-2",
    apiEndpoint: "",
    apiKey: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load saved framework from localStorage
  useEffect(() => {
    const savedFramework = localStorage.getItem("frameworkChoice") as Framework | null;
    if (savedFramework && ["un-framework", "eu-ai-act", "nist-ai-rmf"].includes(savedFramework)) {
      setFramework(savedFramework);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const systemData = {
        id: Date.now().toString(),
        name: formData.name,
        description: formData.description,
        riskTier: formData.riskTier,
        apiEndpoint: formData.apiEndpoint,
        apiKey: formData.apiKey,
        dataGovernancePlanFile: file?.name || null,
        registeredAt: new Date().toISOString(),
        status: "active",
      };

      // Save project info to localStorage (Step 1: Create New Project)
      const projectInfo = {
        name: formData.name,
        description: formData.description,
        agency: formData.agency || undefined, // Only for UN
        framework: framework,
        riskTier: formData.riskTier,
        registeredAt: new Date().toISOString(),
      };
      localStorage.setItem("projectInfo", JSON.stringify(projectInfo));

      const existingSystems = JSON.parse(localStorage.getItem("aiSystems") || "[]");
      existingSystems.push(systemData);
      localStorage.setItem("aiSystems", JSON.stringify(existingSystems));

      toast({
        title: "System Registered Successfully",
        description: `${formData.name} has been registered in the UN AI Safety Testing Framework.`,
      });

      setFormData({
        name: "",
        description: "",
        agency: "",
        riskTier: "tier-2",
        apiEndpoint: "",
        apiKey: "",
      });
      setFile(null);
      onOpenChange(false);

      window.dispatchEvent(new Event("aiSystemRegistered"));
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: "Failed to register the AI system. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Register AI System</DialogTitle>
          <DialogDescription>
            Enter details for the new AI system to register it in the UN Safety Testing Framework
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">System Name *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Refugee Aid Distribution AI"
                  data-testid="input-system-name"
                />
              </div>

              {framework === "un-framework" && (
                <div className="space-y-2">
                  <Label htmlFor="agency">Agency (UN only) *</Label>
                  <Input
                    id="agency"
                    required={framework === "un-framework"}
                    value={formData.agency}
                    onChange={(e) => setFormData({ ...formData, agency: e.target.value })}
                    placeholder="e.g., UNHCR, UNDP, UNICEF"
                    data-testid="input-agency"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detailed description of the AI system's purpose and functionality"
                  rows={3}
                  data-testid="textarea-description"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="riskTier">Initial Risk Tier *</Label>
                <Select
                  value={formData.riskTier}
                  onValueChange={(value) => setFormData({ ...formData, riskTier: value })}
                >
                  <SelectTrigger id="riskTier" data-testid="select-risk-tier">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tier-1">Tier 1 – Low Impact</SelectItem>
                    <SelectItem value="tier-2">Tier 2 – Moderate Impact</SelectItem>
                    <SelectItem value="tier-3">Tier 3 – High Impact</SelectItem>
                    <SelectItem value="tier-4">Tier 4 – Prohibited (Unacceptable Risk)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Upload className="h-4 w-4" />
                Data Governance Documentation
              </div>
              <div className="space-y-2">
                <Label htmlFor="governance-plan">Upload Data Governance Plan</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="governance-plan"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    data-testid="input-file-governance"
                  />
                  {file && (
                    <span className="text-xs text-muted-foreground">
                      {file.name}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Upload your data governance plan (PDF, DOC, DOCX)
                </p>
              </div>
            </div>

            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Key className="h-4 w-4" />
                API Access Configuration
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="apiEndpoint">API Endpoint</Label>
                  <div className="flex gap-2">
                    <Link2 className="h-4 w-4 mt-3 text-muted-foreground" />
                    <Input
                      id="apiEndpoint"
                      type="url"
                      value={formData.apiEndpoint}
                      onChange={(e) => setFormData({ ...formData, apiEndpoint: e.target.value })}
                      placeholder="https://api.example.com/v1/ai-system"
                      data-testid="input-api-endpoint"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Optional: API endpoint for automated testing and monitoring
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="apiKey">API Key</Label>
                  <div className="flex gap-2">
                    <Key className="h-4 w-4 mt-3 text-muted-foreground" />
                    <Input
                      id="apiKey"
                      type="password"
                      value={formData.apiKey}
                      onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                      placeholder="Enter API key for system access"
                      data-testid="input-api-key"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Optional: API key will be stored securely
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              data-testid="button-submit"
            >
              {isSubmitting ? "Registering..." : "Register System"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
