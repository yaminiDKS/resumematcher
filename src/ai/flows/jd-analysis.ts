// This file contains the Genkit flow for analyzing a job description and extracting key skills, tools, and responsibilities.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * @fileOverview Analyzes a job description to extract key skills, tools, and responsibilities.
 *
 * - analyzeJobDescription - A function that handles the job description analysis process.
 * - AnalyzeJobDescriptionInput - The input type for the analyzeJobDescription function.
 * - AnalyzeJobDescriptionOutput - The return type for the analyzeJobDescription function.
 */

const AnalyzeJobDescriptionInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description to analyze.'),
});

export type AnalyzeJobDescriptionInput = z.infer<typeof AnalyzeJobDescriptionInputSchema>;

const AnalyzeJobDescriptionOutputSchema = z.object({
  skills: z
    .array(z.string())
    .describe('A list of skills extracted from the job description.'),
  tools: z
    .array(z.string())
    .describe('A list of tools mentioned in the job description.'),
  responsibilities: z
    .array(z.string())
    .describe('A list of responsibilities outlined in the job description.'),
});

export type AnalyzeJobDescriptionOutput = z.infer<typeof AnalyzeJobDescriptionOutputSchema>;

export async function analyzeJobDescription(
  input: AnalyzeJobDescriptionInput
): Promise<AnalyzeJobDescriptionOutput> {
  return analyzeJobDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeJobDescriptionPrompt',
  input: {schema: AnalyzeJobDescriptionInputSchema},
  output: {schema: AnalyzeJobDescriptionOutputSchema},
  prompt: `You are an expert recruiter. Analyze the following job description and extract the key skills, tools, and responsibilities. Return the results as a JSON object.

Job Description:
{{{jobDescription}}}

Skills:
- A list of skills required for the job.
Tools:
- A list of tools mentioned in the job description.
Responsibilities:
- A list of responsibilities outlined in the job description.`, // Ensure valid JSON is returned
});

const analyzeJobDescriptionFlow = ai.defineFlow(
  {
    name: 'analyzeJobDescriptionFlow',
    inputSchema: AnalyzeJobDescriptionInputSchema,
    outputSchema: AnalyzeJobDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
