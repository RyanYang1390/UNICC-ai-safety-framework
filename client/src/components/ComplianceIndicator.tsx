import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertCircle, XCircle } from "lucide-react";

type ComplianceStatus = "pass" | "review" | "fail";

interface ComplianceIndicatorProps {
  status: ComplianceStatus;
}

const statusConfig = {
  pass: {
    label: "Pass",
    icon: CheckCircle,
    className: "bg-green-600 text-white border-green-700 dark:bg-green-700",
  },
  review: {
    label: "Requires Review",
    icon: AlertCircle,
    className: "bg-yellow-500 text-black border-yellow-600 dark:bg-yellow-600 dark:text-black",
  },
  fail: {
    label: "Non-compliant",
    icon: XCircle,
    className: "bg-red-600 text-white border-red-700 dark:bg-red-700",
  },
};

export default function ComplianceIndicator({ status }: ComplianceIndicatorProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge className={`gap-1 ${config.className}`} data-testid={`badge-compliance-${status}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
