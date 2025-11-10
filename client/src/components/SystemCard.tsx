import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StatusBadge from "./StatusBadge";
import RiskBadge from "./RiskBadge";
import { ExternalLink, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Status = "draft" | "pending-review" | "approved" | "rejected" | "in-testing" | "deployed";
type RiskLevel = "unacceptable" | "high-risk" | "limited-risk" | "minimal-risk";

interface SystemCardProps {
  id: string;
  name: string;
  description: string;
  agencyName: string;
  status: Status;
  riskLevel: RiskLevel;
  owner: string;
  updatedAt: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function SystemCard({
  id,
  name,
  description,
  agencyName,
  status,
  riskLevel,
  owner,
  updatedAt,
  onView,
  onEdit,
  onDelete,
}: SystemCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-system-${id}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg" data-testid={`text-system-name-${id}`}>{name}</CardTitle>
            <CardDescription className="mt-1">{agencyName}</CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" data-testid={`button-menu-${id}`}>
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onView} data-testid={`button-view-${id}`}>
                <ExternalLink className="h-4 w-4 mr-2" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onEdit} data-testid={`button-edit-${id}`}>
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDelete} className="text-destructive" data-testid={`button-delete-${id}`}>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          <StatusBadge status={status} />
          <RiskBadge riskLevel={riskLevel} />
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Owner: {owner}</span>
          <span>Updated {updatedAt}</span>
        </div>
      </CardContent>
    </Card>
  );
}
