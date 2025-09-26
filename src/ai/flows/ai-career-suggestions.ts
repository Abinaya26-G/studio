'use server';

/**
 * @fileOverview AI-driven career suggestion flow.
 *
 * - suggestCareers - A function that suggests career paths based on user interests and personality.
 * - SuggestCareersInput - The input type for the suggestCareers function.
 * - SuggestCareersOutput - The return type for the suggestCareers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCareersInputSchema = z.object({
  interests: z
    .string()
    .describe('A comma-separated list of the student\'s interests.'),
  personality: z
    .string()
    .describe('Description of the student\'s personality traits.'),
});
export type SuggestCareersInput = z.infer<typeof SuggestCareersInputSchema>;

const SuggestCareersOutputSchema = z.object({
  careerSuggestions: z
    .string()
    .describe(
      'A comma-separated list of career suggestions based on the provided interests and personality.'
    ),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the career suggestions.'),
});
export type SuggestCareersOutput = z.infer<typeof SuggestCareersOutputSchema>;

export async function suggestCareers(input: SuggestCareersInput): Promise<SuggestCareersOutput> {
  return suggestCareersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCareersPrompt',
  input: {schema: SuggestCareersInputSchema},
  output: {schema: SuggestCareersOutputSchema},
  prompt: `You are a career counselor specializing in suggesting career paths to students.  Based on the student's interests and personality, suggest some career paths they may not have considered.

Interests: {{{interests}}}
Personality: {{{personality}}}

Output career suggestions as a comma separated list.
Explain your reasoning for these recommendations.`,
});

const suggestCareersFlow = ai.defineFlow(
  {
    name: 'suggestCareersFlow',
    inputSchema: SuggestCareersInputSchema,
    outputSchema: SuggestCareersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
