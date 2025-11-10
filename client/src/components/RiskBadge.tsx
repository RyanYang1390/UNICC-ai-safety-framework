import { Badge } from "@/components/ui/badge";
import { AlertCircle, AlertTriangle, Info, ShieldAlert } from "lucide-react";

type RiskLevel = "unacceptable" | "high-risk" | "limited-risk" | "minimal-risk";

interface RiskBadgeProps {
  riskLevel: RiskLevel;
}

const riskConfig = {
  "unacceptable": {
    label: "Unacceptable",
    icon: ShieldAlert,
    className: "bg-destructive text-destructive-foreground border-destructive-border",
  },
  "high-risk": {
    label: "High Risk",
    icon: AlertCircle,
    className: "bg-orange-500 text-white border-orange-600 dark:bg-orange-600",
  },
  "limited-risk": {
    label: "Limited Risk",
    icon: AlertTriangle,
    className: "bg-yellow-500 text-black border-yellow-600 dark:bg-yellow-600 dark:text-black",
  },
  "minimal-risk": {
    label: "Minimal Risk",
    icon: Info,
    className: "bg-green-600 text-white border-green-700 dark:bg-green-700",
  },
};

export default function RiskBadge({ riskLevel }: RiskBadgeProps) {
  const config = riskConfig[riskLevel];
  const Icon = config.icon;

  return (
    <Badge className={`gap-1 ${config.className}`} data-testid={`badge-risk-${riskLevel}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
