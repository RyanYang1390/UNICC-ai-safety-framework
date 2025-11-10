import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SystemCard from "@/components/SystemCard";
import { Plus, Search } from "lucide-react";

const mockSystems = [
  {
    id: "sys-001",
    name: "Refugee Aid Distribution AI",
    description: "Machine learning system for optimizing humanitarian aid distribution in refugee camps based on demographic and needs assessment data.",
    agencyName: "UNHCR",
    status: "pending-review" as const,
    riskTier: "tier-3" as const,
    owner: "Maria Santos",
    updatedAt: "2 hours ago",
  },
  {
    id: "sys-002",
    name: "Climate Impact Predictor",
    description: "Predictive analytics tool for modeling climate change impacts on vulnerable regions and populations.",
    agencyName: "UNEP",
    status: "approved" as const,
    riskTier: "tier-2" as const,
    owner: "Dr. Chen Wei",
    updatedAt: "1 day ago",
  },
  {
    id: "sys-003",
    name: "Document Translation Bot",
    description: "Internal NLP system for translating administrative documents between UN official languages with context awareness.",
    agencyName: "UNICC",
    status: "deployed" as const,
    riskTier: "tier-1" as const,
    owner: "Ahmed Hassan",
    updatedAt: "3 days ago",
  },
  {
    id: "sys-004",
    name: "Peacekeeping Resource Allocator",
    description: "AI system for resource allocation and logistics optimization in peacekeeping operations across multiple regions.",
    agencyName: "DPKO",
    status: "in-testing" as const,
    riskTier: "tier-3" as const,
    owner: "Colonel James Wu",
    updatedAt: "5 hours ago",
  },
  {
    id: "sys-005",
    name: "Child Protection Risk Analyzer",
    description: "Predictive model for identifying high-risk areas for child rights violations based on socioeconomic indicators.",
    agencyName: "UNICEF",
    status: "approved" as const,
    riskTier: "tier-3" as const,
    owner: "Dr. Sarah Johnson",
    updatedAt: "2 days ago",
  },
  {
    id: "sys-006",
    name: "Disinformation Detection System",
    description: "NLP model for detecting and flagging potential disinformation in social media during humanitarian crises.",
    agencyName: "DGC",
    status: "draft" as const,
    riskTier: "tier-3" as const,
    owner: "Dr. Amira Osman",
    updatedAt: "1 day ago",
  },
];

export default function Systems() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [tierFilter, setTierFilter] = useState<string>("all");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-systems-title">AI Systems</h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor all registered AI systems
          </p>
        </div>
        <Button data-testid="button-register-new">
          <Plus className="h-4 w-4 mr-2" />
          Register New System
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search systems..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-systems"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-status-filter">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="pending-review">Pending Review</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="in-testing">In Testing</SelectItem>
            <SelectItem value="deployed">Deployed</SelectItem>
          </SelectContent>
        </Select>
        <Select value={tierFilter} onValueChange={setTierFilter}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-tier-filter">
            <SelectValue placeholder="Filter by tier" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Risk Tiers</SelectItem>
            <SelectItem value="tier-1">Tier 1 – Low Impact</SelectItem>
            <SelectItem value="tier-2">Tier 2 – Moderate Impact</SelectItem>
            <SelectItem value="tier-3">Tier 3 – High Impact</SelectItem>
            <SelectItem value="tier-4">Tier 4 – Prohibited</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockSystems.map((system) => (
          <SystemCard
            key={system.id}
            {...system}
            onView={() => console.log('View system:', system.id)}
            onEdit={() => console.log('Edit system:', system.id)}
            onDelete={() => console.log('Delete system:', system.id)}
          />
        ))}
      </div>
    </div>
  );
}
