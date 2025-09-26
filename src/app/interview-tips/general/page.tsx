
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
import { CheckCircle } from "lucide-react";

const tips = [
  "Research the company and the role thoroughly.",
  "Prepare answers to common interview questions.",
  "Practice your responses out loud.",
  "Prepare a few thoughtful questions to ask the interviewer.",
  "Plan your outfit the day before.",
  "Get a good night's sleep before the interview.",
  "Arrive 10-15 minutes early, whether in person or online.",
  "Send a thank-you note or email after the interview."
]

export default function GeneralInterviewTipsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full min-h-svh flex-col bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold sm:text-2xl">
              General Interview Tips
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
                    <CardTitle className="font-headline text-3xl flex items-center gap-3">Ace Your Next Interview 💼</CardTitle>
                    <CardDescription>Follow these general tips to make a great impression in any interview.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {tips.map((tip, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary"/>
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
               </Card>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
