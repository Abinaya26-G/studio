
"use server";

import {
  suggestCareers,
  SuggestCareersInput,
} from "@/ai/flows/ai-career-suggestions";
import { z } from "zod";

const FormSchema = z.object({
  interests: z
    .string()
    .min(3, { message: "Please tell us a bit more about your interests." }),
  personality: z
    .string()
    .min(10, { message: "Please describe your personality in a bit more detail." }),
});

export async function getCareerSuggestions(values: SuggestCareersInput) {
  const validatedFields = FormSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Invalid input.",
      issues: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await suggestCareers(validatedFields.data);
    if (!result) {
      return { success: false, error: "Failed to get suggestions from AI." };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("Error getting career suggestions:", error);
    return { success: false, error: "An unexpected error occurred." };
  }
}
