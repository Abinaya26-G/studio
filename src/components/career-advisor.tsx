
"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Lightbulb, Sparkles } from "lucide-react";
import { getCareerSuggestions } from "@/app/actions";
import { SuggestCareersOutput } from "@/ai/flows/ai-career-suggestions";
import { useToast } from "@/hooks/use-toast";

const FormSchema = z.object({
  interests: z
    .string()
    .min(3, { message: "Please tell us a bit more about your interests." })
    .describe("e.g., technology, art, helping others"),
  personality: z
    .string()
    .min(10, {
      message: "Please describe your personality in a bit more detail.",
    })
    .describe("e.g., outgoing, analytical, creative"),
});

export function CareerAdvisor() {
  const [isPending, startTransition] = useTransition();
  const [results, setResults] = useState<SuggestCareersOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      interests: "",
      personality: "",
    },
  });

  function onSubmit(values: z.infer<typeof FormSchema>) {
    setResults(null);
    startTransition(async () => {
      const response = await getCareerSuggestions(values);
      if (response.success && response.data) {
        setResults(response.data);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: response.error || "An unknown error occurred.",
        });
      }
    });
  }

  const careerSuggestionsList =
    results?.careerSuggestions?.split(",").map((s) => s.trim()) || [];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Discover Your Path 🧭</CardTitle>
          <CardDescription>
            Tell us about yourself, and our AI will suggest potential career paths.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Interests</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., technology, art, helping others"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="personality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Personality</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., outgoing, analytical, creative"
                        className="resize-none"
                        {...field}
                        disabled={isPending}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isPending}>
                <Sparkles className="mr-2" />
                {isPending ? "Analyzing..." : "Get Suggestions"}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {isPending && (
        <Card>
          <CardHeader>
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Skeleton className="h-5 w-1/4" />
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-7 w-24 rounded-full" />
                <Skeleton className="h-7 w-32 rounded-full" />
                <Skeleton className="h-7 w-28 rounded-full" />
              </div>
            </div>
            <div className="space-y-2">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </CardContent>
        </Card>
      )}

      {results && (
        <Card className="animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Your AI-Powered Career Suggestions 🤖
            </CardTitle>
            <CardDescription>
              Based on your interests and personality, here are some paths you might enjoy.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-headline font-semibold text-lg mb-3">Suggested Careers</h3>
              <div className="flex flex-wrap gap-2">
                {careerSuggestionsList.map((suggestion) => (
                  <Badge key={suggestion} variant="secondary" className="text-base px-3 py-1">
                    {suggestion}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-headline font-semibold text-lg mb-3 flex items-center gap-2">
                <Lightbulb className="text-accent" />
                Reasoning
              </h3>
              <p className="text-muted-foreground">{results.reasoning}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
