'use server';
/**
 * @fileOverview An AI agent that recommends a course track (Beginner, Intermediate, or Advanced) based on a student's skills and career goals.
 *
 * - aiPathfindRecommendation - A function that handles the course recommendation process.
 * - AIPathfindRecommendationInput - The input type for the aiPathfindRecommendation function.
 * - AIPathfindRecommendationOutput - The return type for the aiPathfindRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIPathfindRecommendationInputSchema = z.object({
  skills: z.string().describe("A description of the student's current skills and knowledge."),
  careerGoals: z.string().describe("A description of the student's career aspirations and goals."),
});
export type AIPathfindRecommendationInput = z.infer<typeof AIPathfindRecommendationInputSchema>;

const AIPathfindRecommendationOutputSchema = z.object({
  recommendedTrack: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The recommended course track for the student.'),
  reasoning: z.string().describe('An explanation for why this course track is recommended based on the provided skills and goals.'),
});
export type AIPathfindRecommendationOutput = z.infer<typeof AIPathfindRecommendationOutputSchema>;

export async function aiPathfindRecommendation(input: AIPathfindRecommendationInput): Promise<AIPathfindRecommendationOutput> {
  return aiPathfindRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPathfindRecommendationPrompt',
  input: { schema: AIPathfindRecommendationInputSchema },
  output: { schema: AIPathfindRecommendationOutputSchema },
  prompt: `You are an AI-powered academic advisor for Ascend Academy. Your goal is to recommend the most suitable course track (Beginner, Intermediate, or Advanced) to a prospective student based on their current skills and career goals.

Here are the student's details:

Student's current skills: {{{skills}}}
Student's career goals: {{{careerGoals}}}

Based on this information, determine which of the three course tracks (Beginner, Intermediate, or Advanced) would be most beneficial for the student. Provide a clear recommendation and a detailed reasoning for your choice.

Ensure your output strictly adheres to the JSON schema for AIPathfindRecommendationOutput, specifically populating 'recommendedTrack' with one of the allowed enum values and providing a comprehensive 'reasoning'.`,
});

const aiPathfindRecommendationFlow = ai.defineFlow(
  {
    name: 'aiPathfindRecommendationFlow',
    inputSchema: AIPathfindRecommendationInputSchema,
    outputSchema: AIPathfindRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
