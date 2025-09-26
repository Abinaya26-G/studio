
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
import { TrendingUp, FileText } from "lucide-react";
import Link from "next/link";

const reports = [
    { name: "The Future of Artificial Intelligence", date: "June 2024", industry: "Technology" },
    { name: "Renewable Energy Market Trends", date: "May 2024", industry: "Energy" },
    { name: "Global Healthcare Outlook", date: "May 2024", industry: "Healthcare" },
    { name: "E-commerce Growth and Analysis", date: "April 2024", industry: "Retail" },
]

export default function IndustryReportsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full min-h-svh flex-col bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold sm:text-2xl">
              Industry Reports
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
                    <CardTitle className="font-headline text-3xl flex items-center gap-3"><TrendingUp/>Industry Insights</CardTitle>
                    <CardDescription>Stay informed with the latest trends and analysis across various industries.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {reports.map((report) => (
                            <Link href="#" key={report.name}>
                                <div className="flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50">
                                    <FileText className="h-8 w-8 text-muted-foreground"/>
                                    <div className="flex-1">
                                        <p className="font-semibold">{report.name}</p>
                                        <p className="text-sm text-muted-foreground">{report.industry} &bull; {report.date}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </CardContent>
               </Card>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
