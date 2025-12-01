import { Badge } from "@/components/ui/badge";
import { AlertCircle, AlertTriangle, Info, ShieldX } from "lucide-react";

type RiskTier = "tier-1" | "tier-2" | "tier-3" | "tier-4";

interface RiskBadgeProps {
  riskTier: RiskTier;
  showLabel?: boolean;
}

const tierConfig = {
  "tier-1": {
    label: "Tier 1 – Low Impact",
    shortLabel: "Tier 1",
    icon: Info,
    className: "bg-green-600 text-white border-green-700 dark:bg-green-700",
  },
  "tier-2": {
    label: "Tier 2 – Moderate Impact",
    shortLabel: "Tier 2",
    icon: AlertTriangle,
    className: "bg-yellow-500 text-black border-yellow-600 dark:bg-yellow-600 dark:text-black",
  },
  "tier-3": {
    label: "Tier 3 – High Impact",
    shortLabel: "Tier 3",
    icon: AlertCircle,
    className: "bg-red-600 text-white border-red-700 dark:bg-red-700",
  },
  "tier-4": {
    label: "Tier 4 – Prohibited (Unacceptable Risk)",
    shortLabel: "Tier 4",
    icon: ShieldX,
    className: "bg-red-900 text-white border-red-950 dark:bg-red-950",
  },
};

export default function RiskBadge({ riskTier, showLabel = true }: RiskBadgeProps) {
  const config = tierConfig[riskTier];
  
  if (!config) {
    return null;
  }
  
  const Icon = config.icon;

  return (
    <Badge className={`gap-1 ${config.className}`} data-testid={`badge-risk-${riskTier}`}>
      <Icon className="h-3 w-3" />
      {showLabel ? config.label : config.shortLabel}
    </Badge>
  );
}
