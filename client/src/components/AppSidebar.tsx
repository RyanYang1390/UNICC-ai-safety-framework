import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  FileText,
  ShieldCheck,
  ClipboardCheck,
  BarChart3,
  Plus,
  Settings,
  HelpCircle,
  Upload,
  Activity,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "./ui/button";
import EnhancedSystemRegistrationDialog from "./EnhancedSystemRegistrationDialog";

const mainItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "AI Systems",
    url: "/systems",
    icon: FileText,
  },
  {
    title: "Risk Assessment",
    url: "/risk-assessment",
    icon: ShieldCheck,
  },
  {
    title: "Testing Protocols",
    url: "/testing",
    icon: ClipboardCheck,
  },
  {
    title: "ASRB Review",
    url: "/asrb",
    icon: BarChart3,
  },
  {
    title: "Documentation",
    url: "/documentation",
    icon: Upload,
  },
  {
    title: "Monitoring",
    url: "/monitoring",
    icon: Activity,
  },
];

const secondaryItems = [
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
  {
    title: "Help & Documentation",
    url: "/help",
    icon: HelpCircle,
  },
];

export default function AppSidebar() {
  const [location] = useLocation();
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">UN AI Safety</span>
            <span className="text-xs text-muted-foreground">Testing Framework</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <div className="px-2 py-2">
            <Button 
              className="w-full" 
              size="sm" 
              onClick={() => setDialogOpen(true)}
              data-testid="button-register-system"
            >
              <Plus className="h-4 w-4 mr-2" />
              Register AI System
            </Button>
          </div>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Resources</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="text-xs text-muted-foreground">
          <div>UNICC AI Hub v1.0</div>
          <div className="mt-1">ISO 42001 Compliant</div>
        </div>
      </SidebarFooter>
      <EnhancedSystemRegistrationDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
      />
    </Sidebar>
  );
}
