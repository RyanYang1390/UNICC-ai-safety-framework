import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  Clock, 
  XCircle, 
  AlertTriangle, 
  FileText, 
  Rocket 
} from "lucide-react";

type Status = "draft" | "pending-review" | "approved" | "rejected" | "in-testing" | "deployed";

interface StatusBadgeProps {
  status: Status;
}

const statusConfig = {
  draft: {
    label: "Draft",
    icon: FileText,
    variant: "secondary" as const,
  },
  "pending-review": {
    label: "Pending Review",
    icon: Clock,
    variant: "outline" as const,
  },
  approved: {
    label: "Approved",
    icon: CheckCircle2,
    variant: "default" as const,
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    variant: "destructive" as const,
  },
  "in-testing": {
    label: "In Testing",
    icon: AlertTriangle,
    variant: "secondary" as const,
  },
  deployed: {
    label: "Deployed",
    icon: Rocket,
    variant: "default" as const,
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className="gap-1" data-testid={`badge-status-${status}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
