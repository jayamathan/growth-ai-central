import { NavLink, useLocation } from "react-router-dom";
import { 
  PenTool, 
  Calendar, 
  BarChart3, 
  Settings, 
  Search,
  Users,
  FileText,
  TrendingUp,
  Home
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navigationItems = [
  {
    title: "Dashboard Home",
    url: "/dashboard",
    icon: Home,
    description: "Central hub with unified metrics, performance overview, and quick actions across all marketing channels"
  },
  {
    title: "Content Generator",
    url: "/dashboard/content",
    icon: PenTool,
    description: "AI-powered content creation for blogs, LinkedIn, Instagram, and Twitter with customizable tone and brand voice"
  },
  {
    title: "Content Calendar",
    url: "/dashboard/calendar",
    icon: Calendar,
    description: "Visual planning system for scheduling and managing content across all platforms with multiple view options"
  },
  {
    title: "SEO Optimizer",
    url: "/dashboard/seo",
    icon: Search,
    description: "Complete SEO suite with keyword research, content optimization, local SEO, and generative engine optimization"
  },
  {
    title: "Analytics",
    url: "/dashboard/analytics",
    icon: BarChart3,
    description: "Omnichannel analytics with AI insights, predictive analytics, A/B testing, and conversational data queries"
  },
  {
    title: "Campaigns",
    url: "/dashboard/campaigns",
    icon: TrendingUp,
    description: "Multi-channel campaign builder with email automation, video scripts, Shopify integration, and CRM sync"
  },
  {
    title: "Team",
    url: "/dashboard/team",
    icon: Users,
    description: "Team collaboration tools, role management, and workflow automation for marketing teams"
  },
  {
    title: "Knowledge Base",
    url: "/dashboard/knowledge",
    icon: FileText,
    description: "Brand guidelines, content templates, and marketing resources for consistent messaging"
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
    description: "Account preferences, integrations, API settings, and system configurations"
  },
];

export function DashboardSidebar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;

  return (
    <TooltipProvider>
      <Sidebar className="w-64 border-r border-border">
        <SidebarHeader className="p-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <PenTool className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-lg">AI Marketer</span>
          </div>
        </SidebarHeader>
        
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <SidebarMenuButton asChild>
                          <NavLink
                            to={item.url}
                            className={({ isActive }) =>
                              `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                                isActive
                                  ? "bg-brand-secondary text-brand-accent font-medium"
                                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
                              }`
                            }
                          >
                            <item.icon className="w-5 h-5" />
                            <span>{item.title}</span>
                          </NavLink>
                        </SidebarMenuButton>
                      </TooltipTrigger>
                      <TooltipContent side="right" className="max-w-xs">
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </TooltipProvider>
  );
}