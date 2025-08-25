// This file generates interview questions and answers based on a job description and resume.
'use server';

/**
 * @fileOverview Generates interview questions and answers based on a job description and resume.
 *
 * - generateInterviewQuestionsAndAnswers - A function that handles the interview questions and answers generation.
 * - InterviewPrepInput - The input type for the generateInterviewQuestionsAndAnswers function.
 * - InterviewPrepOutput - The return type for the generateInterviewQuestionsAndAnswers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterviewPrepInputSchema = z.object({
  jobDescription: z.string().describe('The job description.'),
  resume: z.string().describe('The resume content.'),
});
export type InterviewPrepInput = z.infer<typeof InterviewPrepInputSchema>;

const InterviewPrepOutputSchema = z.object({
  questionsAndAnswers: z.array(
    z.object({
      question: z.string().describe('A likely interview question.'),
      answer: z.string().describe('A sample answer using the resume context.'),
    })
  ).describe('An array of interview questions and sample answers.'),
});
export type InterviewPrepOutput = z.infer<typeof InterviewPrepOutputSchema>;

export async function generateInterviewQuestionsAndAnswers(input: InterviewPrepInput): Promise<InterviewPrepOutput> {
  return interviewPrepFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interviewPrepPrompt',
  input: {schema: InterviewPrepInputSchema},
  output: {schema: InterviewPrepOutputSchema},
  prompt: `You are an expert career coach helping job seekers prepare for interviews.

  Based on the following job description and resume, generate 5-10 likely interview questions and sample answers.
  The sample answers should use the context of the resume.

  Job Description: {{{jobDescription}}}
  Resume: {{{resume}}}

  Format the output as a JSON array of objects, where each object has a "question" and an "answer" field.
  `,
});

const interviewPrepFlow = ai.defineFlow(
  {
    name: 'interviewPrepFlow',
    inputSchema: InterviewPrepInputSchema,
    outputSchema: InterviewPrepOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
