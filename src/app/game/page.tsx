
'use client';

import {
    SidebarProvider,
    SidebarInset,
    SidebarTrigger,
  } from "@/components/ui/sidebar";
  import { AppSidebar } from "@/components/layout/app-sidebar";
  import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
  import { KnowledgeQuiz } from "@/components/knowledge-quiz";
  
  export default function GamePage() {
    return (
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <div className="flex h-full min-h-svh flex-col bg-background">
            <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
              <SidebarTrigger className="md:hidden" />
              <h1 className="font-headline text-xl font-semibold sm:text-2xl">
                Knowledge Quiz
              </h1>
              <div className="ml-auto">
                <Avatar>
                  <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </div>
            </header>
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
              <div className="mx-auto max-w-2xl">
                <KnowledgeQuiz />
              </div>
            </main>
          </div>
        </SidebarInset>
      </SidebarProvider>
    );
  }
  