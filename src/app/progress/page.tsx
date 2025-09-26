
'use client';

import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";
import { CheckCircle, Briefcase, FileText, Target } from "lucide-react";

const AnimatedProgress = ({ value }: { value: number }) => {
    const [progress, setProgress] = useState(0);
  
    useEffect(() => {
      const timer = setTimeout(() => setProgress(value), 500);
      return () => clearTimeout(timer);
    }, [value]);
  
    return <Progress value={progress} className="h-2" />;
}

export default function ProgressPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full min-h-svh flex-col bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold sm:text-2xl">
              Your Progress
            </h1>
            <div className="ml-auto">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            <div className="mx-auto max-w-4xl space-y-8">
               <Card className="animate-in fade-in-50">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-3">Your Career Journey 🚀</CardTitle>
                    <CardDescription>Track your progress and see how far you've come.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                    <Card className="transform transition-transform hover:scale-105 hover:shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Applications Sent</CardTitle>
                            <Briefcase className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12</div>
                            <p className="text-xs text-muted-foreground">+2 this week</p>
                            <AnimatedProgress value={60}/>
                        </CardContent>
                    </Card>
                    <Card className="transform transition-transform hover:scale-105 hover:shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Resumes Built</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">3</div>
                            <p className="text-xs text-muted-foreground">1 new template used</p>
                            <AnimatedProgress value={75}/>
                        </CardContent>
                    </Card>
                    <Card className="transform transition-transform hover:scale-105 hover:shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Interviews Completed</CardTitle>
                            <CheckCircle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">4</div>
                            <p className="text-xs text-muted-foreground">1 upcoming</p>
                            <AnimatedProgress value={40}/>
                        </CardContent>
                    </Card>
                     <Card className="transform transition-transform hover:scale-105 hover:shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Goals Achieved</CardTitle>
                            <Target className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">1</div>
                            <p className="text-xs text-muted-foreground">Keep chasing your dreams!</p>
                            <AnimatedProgress value={25}/>
                        </CardContent>
                    </Card>
                </CardContent>
               </Card>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
