import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import RiskBadge from "@/components/RiskBadge";
import type { Framework, RiskTier } from "@shared/schema";

interface RiskClassificationProps {
  framework: Framework;
  onTierChange: (tier: RiskTier) => void;
  initialTier?: RiskTier;
}

/**
 * Framework-Specific Risk Classification Component (Step 2)
 * 
 * Implements different risk classification logic based on framework:
 * - UN Framework: Domain × Critical Capability Level matrix
 * - EU AI Act: High-risk domain checkboxes
 * - NIST AI RMF: Likelihood × Impact calculation
 */
export default function RiskClassification({
  framework,
  onTierChange,
  initialTier = "tier-2",
}: RiskClassificationProps) {
  const [riskTier, setRiskTier] = useState<RiskTier>(initialTier);

  // UN Framework: Domain × CCL Matrix
  const [domain, setDomain] = useState<string>("");
  const [ccl, setCcl] = useState<string>("");

  // EU AI Act: High-risk domains
  const [highRiskDomains, setHighRiskDomains] = useState<string[]>([]);
  const euHighRiskDomains = [
    "Biometric identification and categorization",
    "Management and operation of critical infrastructure",
    "Education and vocational training",
    "Employment, worker management, and access to self-employment",
    "Access to and enjoyment of essential private services",
    "Law enforcement",
    "Migration, asylum, and border control management",
    "Administration of justice and democratic processes",
  ];

  // NIST AI RMF: Likelihood × Impact
  const [likelihood, setLikelihood] = useState<string>("");
  const [impact, setImpact] = useState<string>("");

  useEffect(() => {
    setRiskTier(initialTier);
  }, [initialTier]);

  // UN Framework: Calculate tier from Domain × CCL
  useEffect(() => {
    if (framework === "un-framework" && domain && ccl) {
      // Simplified logic: Higher domain risk + higher CCL = higher tier
      const domainRisk = ["low", "moderate", "high", "critical"].indexOf(domain);
      const cclLevel = ["low", "moderate", "high", "critical"].indexOf(ccl);
      const combinedRisk = domainRisk + cclLevel;

      let tier: RiskTier;
      if (combinedRisk <= 1) tier = "tier-1";
      else if (combinedRisk <= 3) tier = "tier-2";
      else if (combinedRisk <= 5) tier = "tier-3";
      else tier = "tier-4";

      setRiskTier(tier);
      onTierChange(tier);
      localStorage.setItem("riskTier", tier);
    }
  }, [framework, domain, ccl, onTierChange]);

  // EU AI Act: High-risk domains → Tier 3
  useEffect(() => {
    if (framework === "eu-ai-act") {
      const tier: RiskTier = highRiskDomains.length > 0 ? "tier-3" : "tier-1";
      setRiskTier(tier);
      onTierChange(tier);
      localStorage.setItem("riskTier", tier);
    }
  }, [framework, highRiskDomains, onTierChange]);

  // NIST AI RMF: Likelihood × Impact → Risk Level
  useEffect(() => {
    if (framework === "nist-ai-rmf" && likelihood && impact) {
      const likelihoodLevel = ["low", "moderate", "high"].indexOf(likelihood);
      const impactLevel = ["low", "moderate", "high"].indexOf(impact);
      const combinedRisk = likelihoodLevel + impactLevel;

      let tier: RiskTier;
      if (combinedRisk <= 1) tier = "tier-1";
      else if (combinedRisk <= 2) tier = "tier-2";
      else tier = "tier-3";

      setRiskTier(tier);
      onTierChange(tier);
      localStorage.setItem("riskTier", tier);
    }
  }, [framework, likelihood, impact, onTierChange]);

  const handleDomainToggle = (domainName: string) => {
    setHighRiskDomains((prev) => {
      if (prev.includes(domainName)) {
        return prev.filter((d) => d !== domainName);
      } else {
        return [...prev, domainName];
      }
    });
  };

  if (framework === "un-framework") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Risk Tier Classification</CardTitle>
          <CardDescription>
            Two-axis matrix: Domain of Application × Critical Capability Level (CCL)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Domain of Application</Label>
            <Select value={domain} onValueChange={setDomain}>
              <SelectTrigger>
                <SelectValue placeholder="Select domain..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low Risk Domain</SelectItem>
                <SelectItem value="moderate">Moderate Risk Domain</SelectItem>
                <SelectItem value="high">High Risk Domain</SelectItem>
                <SelectItem value="critical">Critical Risk Domain</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Critical Capability Level (CCL)</Label>
            <Select value={ccl} onValueChange={setCcl}>
              <SelectTrigger>
                <SelectValue placeholder="Select CCL..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low CCL</SelectItem>
                <SelectItem value="moderate">Moderate CCL</SelectItem>
                <SelectItem value="high">High CCL</SelectItem>
                <SelectItem value="critical">Critical CCL</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-center py-4">
            <RiskBadge riskTier={riskTier} />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (framework === "eu-ai-act") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Risk Classification</CardTitle>
          <CardDescription>
            Select high-risk domains per EU AI Act Annex III
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {euHighRiskDomains.map((domainName) => (
              <div key={domainName} className="flex items-start gap-2">
                <Checkbox
                  id={`domain-${domainName}`}
                  checked={highRiskDomains.includes(domainName)}
                  onCheckedChange={() => handleDomainToggle(domainName)}
                />
                <Label
                  htmlFor={`domain-${domainName}`}
                  className="text-sm cursor-pointer flex-1"
                >
                  {domainName}
                </Label>
              </div>
            ))}
          </div>

          <div className="flex justify-center py-4">
            <RiskBadge riskTier={riskTier} />
          </div>

          {highRiskDomains.length > 0 && (
            <p className="text-sm text-muted-foreground text-center">
              High Risk → Tier 3 (High Impact)
            </p>
          )}
        </CardContent>
      </Card>
    );
  }

  if (framework === "nist-ai-rmf") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Risk Classification</CardTitle>
          <CardDescription>
            Calculate overall risk: Likelihood × Impact
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Likelihood</Label>
            <Select value={likelihood} onValueChange={setLikelihood}>
              <SelectTrigger>
                <SelectValue placeholder="Select likelihood..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Impact</Label>
            <Select value={impact} onValueChange={setImpact}>
              <SelectTrigger>
                <SelectValue placeholder="Select impact..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-center py-4">
            <RiskBadge riskTier={riskTier} />
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}







