// src/ai/flows/resume-tailoring.ts
'use server';

/**
 * @fileOverview A resume tailoring AI agent. Compares a job description with a resume, highlights missing skills,
 * and generates a tailored resume draft.
 *
 * - tailorResume - A function that handles the resume tailoring process.
 * - TailorResumeInput - The input type for the tailorResume function.
 * - TailorResumeOutput - The return type for the tailorResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TailorResumeInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume (PDF or DOCX).'),
  jobDescription: z.string().describe('The job description text.'),
});
export type TailorResumeInput = z.infer<typeof TailorResumeInputSchema>;

const TailorResumeOutputSchema = z.object({
  tailoredResume: z.string().describe('The tailored resume draft.'),
  missingSkills: z.array(z.string()).describe('The list of missing skills.'),
  matchedSkills: z.array(z.string()).describe('The list of matched skills.'),
});
export type TailorResumeOutput = z.infer<typeof TailorResumeOutputSchema>;

export async function tailorResume(input: TailorResumeInput): Promise<TailorResumeOutput> {
  return tailorResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tailorResumePrompt',
  input: {schema: TailorResumeInputSchema},
  output: {schema: TailorResumeOutputSchema},
  prompt: `You are a resume tailoring expert. Compare the job description with the resume and identify missing skills.
  Then, generate a tailored resume draft that emphasizes relevant skills and keywords from the job description.
  Also, list the missing and matched skills.

  Job Description:
  {{jobDescription}}

  Resume:
  {{resumeText}}`,
});

const tailorResumeFlow = ai.defineFlow(
  {
    name: 'tailorResumeFlow',
    inputSchema: TailorResumeInputSchema,
    outputSchema: TailorResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
