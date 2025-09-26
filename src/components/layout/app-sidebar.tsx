
"use client";
import {
  BookOpen,
  Compass,
  History,
  LayoutDashboard,
  Users,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useSidebar } from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AppSidebar() {
  const { state } = useSidebar();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <div className="flex items-center gap-2.5">
          <Compass className="size-8 text-primary" />
          <h1 className="font-headline text-2xl font-semibold text-primary">
            Career Compass
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/" legacyBehavior passHref>
              <SidebarMenuButton asChild tooltip="Dashboard" isActive={isActive('/')}>
                <LayoutDashboard />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Collapsible>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip="Resources" className="w-full justify-start">
                  <BookOpen />
                  <span>Resources</span>
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <Link href="/resume-building" legacyBehavior passHref>
                      <SidebarMenuSubButton isActive={isActive('/resume-building')}>
                        Resume Building
                      </SidebarMenuSubButton>
                    </Link>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <Link href="/interview-tips" legacyBehavior passHref>
                      <SidebarMenuSubButton isActive={isActive('/interview-tips')}>
                        Interview Tips
                      </SidebarMenuSubButton>
                    </Link>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                     <Link href="/industry-reports" legacyBehavior passHref>
                        <SidebarMenuSubButton isActive={isActive('/industry-reports')}>
                          Industry Reports
                        </SidebarMenuSubButton>
                     </Link>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Experts">
              <Users />
              <span>Experts</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Progress">
              <History />
              <span>Progress</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex flex-col items-center justify-center gap-2 p-4 text-center text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          <p>&copy; 2024 Career Compass</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
