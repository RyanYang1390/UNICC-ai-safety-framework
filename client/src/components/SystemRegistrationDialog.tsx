import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import type { InsertAISystem } from "@shared/schema";

interface SystemRegistrationDialogProps {
  onSubmit: (data: InsertAISystem) => void;
  isLoading?: boolean;
}

export default function SystemRegistrationDialog({ onSubmit, isLoading }: SystemRegistrationDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<InsertAISystem>({
    name: "",
    description: "",
    agencyName: "",
    systemType: "nlp",
    riskTier: "tier-2",
    status: "draft",
    owner: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setOpen(false);
    setFormData({
      name: "",
      description: "",
      agencyName: "",
      systemType: "nlp",
      riskTier: "tier-2",
      status: "draft",
      owner: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="button-register-new">
          <Plus className="h-4 w-4 mr-2" />
          Register New System
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Register AI System</DialogTitle>
          <DialogDescription>
            Enter details for the new AI system to register it in the UN Safety Testing Framework
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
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
              <div className="space-y-2">
                <Label htmlFor="agencyName">UN Agency *</Label>
                <Input
                  id="agencyName"
                  required
                  value={formData.agencyName}
                  onChange={(e) => setFormData({ ...formData, agencyName: e.target.value })}
                  placeholder="e.g., UNHCR"
                  data-testid="input-agency-name"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner">System Owner *</Label>
              <Input
                id="owner"
                required
                value={formData.owner}
                onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                placeholder="e.g., Maria Santos"
                data-testid="input-owner"
              />
            </div>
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
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="systemType">System Type *</Label>
                <Select
                  value={formData.systemType}
                  onValueChange={(value) => setFormData({ ...formData, systemType: value })}
                >
                  <SelectTrigger id="systemType" data-testid="select-system-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nlp">NLP / Language Processing</SelectItem>
                    <SelectItem value="computer-vision">Computer Vision</SelectItem>
                    <SelectItem value="predictive-analytics">Predictive Analytics</SelectItem>
                    <SelectItem value="decision-support">Decision Support</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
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
          </div>
          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} data-testid="button-submit">
              {isLoading ? "Registering..." : "Register System"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
