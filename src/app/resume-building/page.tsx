
import Image from "next/image";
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
import { Button } from "@/components/ui/button";

const resumeTemplates = [
  {
    id: "modern",
    name: "Modern Professional",
    description: "A clean and professional template for any industry.",
    imageUrl: "https://picsum.photos/seed/resume1/600/800",
    imageHint: "resume template",
  },
  {
    id: "creative",
    name: "Creative Portfolio",
    description: "Perfect for artists, designers, and developers.",
    imageUrl: "https://picsum.photos/seed/resume2/600/800",
    imageHint: "creative resume",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "A simple, elegant, and straightforward resume.",
    imageUrl: "https://picsum.photos/seed/resume3/600/800",
    imageHint: "simple resume",
  },
];

export default function ResumeBuildingPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full min-h-svh flex-col bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold sm:text-2xl">
              Resume Building
            </h1>
            <div className="ml-auto">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            <div className="mx-auto max-w-5xl space-y-8">
              <div className="space-y-2">
                <h2 className="font-headline text-3xl font-bold">
                  Resume Templates 📄
                </h2>
                <p className="text-muted-foreground">
                  Browse our templates to find the perfect starting point for your resume.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {resumeTemplates.map((template) => (
                  <Card key={template.id} className="overflow-hidden">
                    <div className="relative h-96 w-full">
                      <Image
                        src={template.imageUrl}
                        alt={template.name}
                        fill
                        className="object-cover object-top"
                        data-ai-hint={template.imageHint}
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="font-headline text-xl">{template.name}</CardTitle>
                      <CardDescription>{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">Use Template</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
