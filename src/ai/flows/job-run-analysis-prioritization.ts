'use server';

/**
 * @fileOverview AI tool to analyze daily job runs and prioritize support interventions.
 *
 * - analyzeJobRunAndPrioritize - A function that analyzes job runs and prioritizes support interventions.
 * - AnalyzeJobRunAndPrioritizeInput - The input type for the analyzeJobRunAndPrioritize function.
 * - AnalyzeJobRunAndPrioritizeOutput - The return type for the analyzeJobRunAndPrioritize function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeJobRunAndPrioritizeInputSchema = z.object({
  jobName: z.string().describe('The name of the job that was run.'),
  startTime: z.string().describe('The start time of the job run.'),
  endTime: z.string().describe('The end time of the job run.'),
  status: z.string().describe('The status of the job run (e.g., success, failure).'),
  logDetails: z.string().describe('Detailed logs from the job run.'),
});
export type AnalyzeJobRunAndPrioritizeInput = z.infer<typeof AnalyzeJobRunAndPrioritizeInputSchema>;

const AnalyzeJobRunAndPrioritizeOutputSchema = z.object({
  priority: z.string().describe('The priority level for support intervention (e.g., high, medium, low).'),
  reason: z.string().describe('The reasoning behind the assigned priority level.'),
  escalationRequired: z.boolean().describe('Whether escalation is required based on the analysis.'),
  suggestedActions: z.string().describe('Suggested actions for support staff to take.'),
});
export type AnalyzeJobRunAndPrioritizeOutput = z.infer<typeof AnalyzeJobRunAndPrioritizeOutputSchema>;

export async function analyzeJobRunAndPrioritize(
  input: AnalyzeJobRunAndPrioritizeInput
): Promise<AnalyzeJobRunAndPrioritizeOutput> {
  return analyzeJobRunAndPrioritizeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeJobRunAndPrioritizePrompt',
  input: {schema: AnalyzeJobRunAndPrioritizeInputSchema},
  output: {schema: AnalyzeJobRunAndPrioritizeOutputSchema},
  prompt: `You are an AI assistant helping support staff prioritize job run interventions.

  Analyze the following job run details and determine the priority for support intervention,
  the reasoning behind the priority, whether escalation is required, and suggest actions for support staff.

  Job Name: {{{jobName}}}
  Start Time: {{{startTime}}}
  End Time: {{{endTime}}}
  Status: {{{status}}}
  Log Details: {{{logDetails}}}

  Provide your analysis and recommendations in the following format:
  {
    "priority": "[high, medium, or low]",
    "reason": "[reasoning for the assigned priority]",
    "escalationRequired": [true or false],
    "suggestedActions": "[suggested actions for support staff]"
  }`,
});

const analyzeJobRunAndPrioritizeFlow = ai.defineFlow(
  {
    name: 'analyzeJobRunAndPrioritizeFlow',
    inputSchema: AnalyzeJobRunAndPrioritizeInputSchema,
    outputSchema: AnalyzeJobRunAndPrioritizeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
