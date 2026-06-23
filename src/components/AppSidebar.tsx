import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  FileBarChart,
  Utensils,
  Settings,
  Database,
  ChefHat,
  ChevronDown,
  Calculator,
  FileText,
  PackageOpen,
} from "lucide-react";
import { useState } from "react";
import { CalculatorDialog } from "@/components/CalculatorDialog";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Members", url: "/members", icon: Users },
  { title: "Attendance", url: "/attendance", icon: ClipboardCheck },
  { title: "Inventory", url: "/inventory", icon: PackageOpen },
  { title: "Reports", url: "/reports", icon: FileBarChart },
  { title: "Meal Summary", url: "/meal-summary", icon: Utensils },
  { title: "Billing", url: "/billing", icon: FileText },
  { title: "Settings", url: "/settings", icon: Settings },
  { title: "Backup & Export", url: "/backup", icon: Database },
];

export function AppSidebar() {
  const [calcOpen, setCalcOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (url: string) => pathname === url || (url === "/members" && pathname === "/");

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md">
            <ChefHat className="h-5 w-5" />
          </div>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <div className="truncate text-base font-bold text-sidebar-foreground">MessMate</div>
            <div className="truncate text-[11px] text-sidebar-foreground/60">
              Manage Attendance System
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 pt-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    tooltip={item.title}
                    className="h-10 data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:font-semibold"
                  >
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}

              <SidebarMenuItem key="calculator">
                <SidebarMenuButton
                  tooltip="Calculator"
                  onClick={() => setCalcOpen(true)}
                  className="h-10 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Calculator</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <Avatar className="h-9 w-9 shrink-0">
            <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-xs font-semibold">
              AU
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <div className="truncate text-sm font-medium text-sidebar-foreground">Admin User</div>
            <div className="truncate text-[11px] text-sidebar-foreground/60">Mess Manager</div>
          </div>
          <ChevronDown className="h-4 w-4 shrink-0 text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden" />
        </div>
      </SidebarFooter>
      <CalculatorDialog open={calcOpen} onOpenChange={setCalcOpen} />
    </Sidebar>
  );
}
