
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
import { BookOpenCheck } from "lucide-react";
import Link from "next/link";

const courses = [
    { name: "Introduction to Python", platform: "Coursera", field: "Programming" },
    { name: "Digital Marketing Specialization", platform: "Coursera", field: "Marketing" },
    { name: "Machine Learning A-Z", platform: "Udemy", field: "Data Science" },
    { name: "Graphic Design Masterclass", platform: "Udemy", field: "Design" },
    { name: "The Complete Web Developer in 2024", platform: "Udemy", field: "Web Development" },
]

export default function OnlineCoursesPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full min-h-svh flex-col bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold sm:text-2xl">
              Online Courses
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
                    <CardTitle className="font-headline text-3xl flex items-center gap-3"><BookOpenCheck/>Online Courses</CardTitle>
                    <CardDescription>Expand your skills with these popular online courses from leading platforms.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {courses.map((course) => (
                            <Link href="#" key={course.name}>
                                <div className="flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50">
                                    <div className="flex-1">
                                        <p className="font-semibold">{course.name}</p>
                                        <p className="text-sm text-muted-foreground">{course.platform} &bull; {course.field}</p>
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
