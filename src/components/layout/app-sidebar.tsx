
"use client";
import {
  BookOpen,
  Compass,
  History,
  LayoutDashboard,
  Users,
  Briefcase,
  Target,
  GraduationCap,
  Building2,
  Linkedin,
  Gamepad2,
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

  const isActive = (path: string) => pathname === path || (pathname.startsWith(path) && path !== '/');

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
            <SidebarMenuButton asChild tooltip="Dashboard" isActive={isActive('/')}>
              <Link href="/">
                <LayoutDashboard />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Collapsible>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip="Resources" className="w-full justify-start" isActive={isActive('/resume-building') || isActive('/industry-reports') || isActive('/online-courses')}>
                  <BookOpen />
                  <span>Resources</span>
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/resume-building')}>
                      <Link href="/resume-building">Resume Building</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/industry-reports')}>
                      <Link href="/industry-reports">Industry Reports</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/online-courses')}>
                        <Link href="/online-courses">Online Courses</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                            <Linkedin className="h-4 w-4" />
                            LinkedIn
                        </a>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                   <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                        <a href="https://www.indeed.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                            <Building2 className="h-4 w-4" />
                            Indeed
                        </a>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                   <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                        <a href="https://www.glassdoor.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                            <GraduationCap className="h-4 w-4" />
                            Glassdoor
                        </a>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Collapsible>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip="Interview Tips" className="w-full justify-start" isActive={isActive('/interview-tips')}>
                  <Briefcase />
                  <span>Interview Tips</span>
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/interview-tips/general')}>
                      <Link href="/interview-tips/general">General Tips</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/interview-tips/cse')}>
                      <Link href="/interview-tips/cse">CSE</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/interview-tips/it')}>
                      <Link href="/interview-tips/it">IT</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/interview-tips/civil')}>
                      <Link href="/interview-tips/civil">Civil</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                   <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/interview-tips/stock-market')}>
                      <Link href="/interview-tips/stock-market">Stock Market</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                   <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild isActive={isActive('/interview-tips/business')}>
                      <Link href="/interview-tips/business">Business</Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Your Goal" isActive={isActive('/your-goal')}>
              <Link href="/your-goal">
                <Target />
                <span>Your Goal</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Progress" isActive={isActive('/progress')}>
              <Link href="/progress">
                <History />
                <span>Progress</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Knowledge Quiz" isActive={isActive('/game')}>
              <Link href="/game">
                <Gamepad2 />
                <span>Knowledge Quiz</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Experts">
              <Users />
              <span>Experts</span>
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
