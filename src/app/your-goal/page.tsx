
'use client';

import { useState, useEffect } from "react";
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
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Target, Save, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const GOAL_STORAGE_KEY = "userCareerGoal";

export default function YourGoalPage() {
    const [goal, setGoal] = useState("");
    const [isLoaded, setIsLoaded] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        try {
            const savedGoal = localStorage.getItem(GOAL_STORAGE_KEY);
            if (savedGoal) {
                setGoal(savedGoal);
            }
        } catch (error) {
            console.error("Failed to read from localStorage", error);
        }
        setIsLoaded(true);
    }, []);

    const handleSave = () => {
        try {
            localStorage.setItem(GOAL_STORAGE_KEY, goal);
            toast({
                title: "Goal Saved! 🎯",
                description: "Your goal has been successfully saved. Keep working towards it!",
            });
        } catch (error) {
            console.error("Failed to save to localStorage", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not save your goal. Please try again.",
            });
        }
    };

    const handleClear = () => {
        setGoal("");
        try {
            localStorage.removeItem(GOAL_STORAGE_KEY);
            toast({
                title: "Goal Cleared!",
                description: "Ready for a new dream? Your previous goal has been cleared.",
            });
        } catch (error) {
            console.error("Failed to clear from localStorage", error);
        }
    }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full min-h-svh flex-col bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold sm:text-2xl">
              Your Goal
            </h1>
            <div className="ml-auto">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            <div className="mx-auto max-w-3xl space-y-8">
               <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-3"><Target/>Your Goal</CardTitle>
                    <CardDescription>A place to define and focus on your dreams. Write your dreams here and chase them with all your might! ✨🚀</CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea
                        placeholder="Write your dreams here..."
                        className="min-h-48 resize-none text-base"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        disabled={!isLoaded}
                    />
                </CardContent>
                <CardFooter className="gap-2">
                    <Button onClick={handleSave}>
                        <Save className="mr-2 h-4 w-4" />
                        Save Goal
                    </Button>
                    {goal && (
                        <Button variant="outline" onClick={handleClear}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Clear Goal
                        </Button>
                    )}
                </CardFooter>
               </Card>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
