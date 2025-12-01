import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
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
import SystemRegistrationDialog from "@/components/SystemRegistrationDialog";
import { Search } from "lucide-react";
import { systemsApi } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertAISystem } from "@shared/schema";

export default function Systems() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [tierFilter, setTierFilter] = useState<string>("all");

  const { data: systems = [], isLoading } = useQuery({
    queryKey: ["/api/systems"],
    queryFn: systemsApi.getAll,
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertAISystem) => systemsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/systems"] });
      toast({
        title: "System Registered",
        description: "AI system has been successfully registered.",
      });
    },
    onError: () => {
      toast({
        title: "Registration Failed",
        description: "Failed to register AI system. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => systemsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/systems"] });
      toast({
        title: "System Deleted",
        description: "AI system has been successfully deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Deletion Failed",
        description: "Failed to delete AI system. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredSystems = systems.filter((system) => {
    const matchesSearch = system.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      system.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      system.agencyName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || system.status === statusFilter;
    const matchesTier = tierFilter === "all" || system.riskTier === tierFilter;
    return matchesSearch && matchesStatus && matchesTier;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-systems-title">AI Systems</h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor all registered AI systems
          </p>
        </div>
        <SystemRegistrationDialog
          onSubmit={(data) => createMutation.mutate(data)}
          isLoading={createMutation.isPending}
        />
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
            <SelectItem value="tier-4">Tier 4 – Prohibited (Unacceptable Risk)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading systems...</p>
        </div>
      ) : filteredSystems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {systems.length === 0
              ? "No AI systems registered yet. Register your first system to get started."
              : "No systems match your filters."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSystems.map((system) => (
            <SystemCard
              key={system.id}
              id={system.id}
              name={system.name}
              description={system.description}
              agencyName={system.agencyName}
              status={system.status as any}
              riskTier={system.riskTier as any}
              owner={system.owner}
              updatedAt={new Date(system.updatedAt).toLocaleDateString()}
              onView={() => console.log('View system:', system.id)}
              onEdit={() => console.log('Edit system:', system.id)}
              onDelete={() => {
                if (confirm(`Are you sure you want to delete "${system.name}"?`)) {
                  deleteMutation.mutate(system.id);
                }
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
