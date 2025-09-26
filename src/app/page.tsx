
import Image from "next/image";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { CareerAdvisor } from "@/components/career-advisor";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame } from "lucide-react";

function Streak() {
  const streakDays = 7; // Example streak
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your Streak</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <div className="relative">
          <Flame className="size-24 text-orange-400 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]" />
          <div className="absolute inset-0 flex items-center justify-center">
             <span className="text-2xl font-bold text-white">{streakDays}</span>
          </div>
        </div>
        <p className="text-lg font-semibold">{streakDays}-day streak!</p>
        <p className="text-muted-foreground">
          Keep it up! You're on fire! 🔥
        </p>
      </CardContent>
    </Card>
  );
}


export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex h-full min-h-svh flex-col bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="font-headline text-xl font-semibold sm:text-2xl">
              Dashboard
            </h1>
            <div className="ml-auto">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
              <div className="space-y-8 lg:col-span-2">
                {heroImage && (
                  <Card className="overflow-hidden">
                    <div className="relative h-48 w-full sm:h-64">
                      <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={heroImage.imageHint}
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-6">
                        <h2 className="font-headline text-3xl font-bold text-white md:text-4xl">
                          Find Your Future
                        </h2>
                        <p className="mt-2 max-w-lg text-gray-200">
                          Answer a few questions to get personalized career suggestions from our AI.
                        </p>
                      </div>
                    </div>
                  </Card>
                )}
                <CareerAdvisor />
              </div>
              <div className="space-y-8">
                <Streak />
              </div>
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
