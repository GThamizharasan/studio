'use server';

/**
 * @fileOverview An AI-powered tool that automatically parses Oracle logs for potential bugs in the underlying application and offers concrete remediation steps.
 *
 * - proactiveBugDetection - A function that handles the bug detection process.
 * - ProactiveBugDetectionInput - The input type for the proactiveBugDetection function.
 * - ProactiveBugDetectionOutput - The return type for the proactiveBugDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProactiveBugDetectionInputSchema = z.object({
  oracleLog: z
    .string()
    .describe('The Oracle log data to be analyzed for potential bugs.'),
});

export type ProactiveBugDetectionInput = z.infer<
  typeof ProactiveBugDetectionInputSchema
>;

const ProactiveBugDetectionOutputSchema = z.object({
  potentialBugs: z
    .array(z.string())
    .describe('An array of potential bugs identified in the Oracle log.'),
  remediationSteps: z
    .array(z.string())
    .describe(
      'An array of concrete remediation steps for each potential bug identified.'
    ),
});

export type ProactiveBugDetectionOutput = z.infer<
  typeof ProactiveBugDetectionOutputSchema
>;

export async function proactiveBugDetection(
  input: ProactiveBugDetectionInput
): Promise<ProactiveBugDetectionOutput> {
  return proactiveBugDetectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'proactiveBugDetectionPrompt',
  input: {schema: ProactiveBugDetectionInputSchema},
  output: {schema: ProactiveBugDetectionOutputSchema},
  prompt: `You are an expert Oracle database administrator and bug identifier.

You will analyze the provided Oracle log data for potential bugs in the underlying application.
For each potential bug identified, you will provide concrete remediation steps.

Oracle Log Data: {{{oracleLog}}} `,
});

const proactiveBugDetectionFlow = ai.defineFlow(
  {
    name: 'proactiveBugDetectionFlow',
    inputSchema: ProactiveBugDetectionInputSchema,
    outputSchema: ProactiveBugDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
