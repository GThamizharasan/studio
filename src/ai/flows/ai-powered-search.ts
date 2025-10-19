'use server';

/**
 * @fileOverview Implements an AI-powered search functionality to find relevant information within support guides, SOPs, and manuals.
 *
 * - aiPoweredSearch - A function that searches support documents using AI.
 * - AIPoweredSearchInput - The input type for the aiPoweredSearch function.
 * - AIPoweredSearchOutput - The return type for the aiPoweredSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredSearchInputSchema = z.object({
  query: z.string().describe('The search query entered by the user.'),
  documents: z
    .array(z.string())
    .describe('An array of support documents to search through.'),
});
export type AIPoweredSearchInput = z.infer<typeof AIPoweredSearchInputSchema>;

const AIPoweredSearchOutputSchema = z.object({
  results: z
    .array(z.string())
    .describe('An array of relevant documents based on the search query.'),
});
export type AIPoweredSearchOutput = z.infer<typeof AIPoweredSearchOutputSchema>;

export async function aiPoweredSearch(input: AIPoweredSearchInput): Promise<AIPoweredSearchOutput> {
  return aiPoweredSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredSearchPrompt',
  input: {schema: AIPoweredSearchInputSchema},
  output: {schema: AIPoweredSearchOutputSchema},
  prompt: `You are an AI assistant designed to search through support documents and find the most relevant information based on a user's query.

  Given the following query:
  {{query}}

  And the following documents:
  {{#each documents}}
  - {{{this}}}
  {{/each}}

  Please return an array of the documents that are most relevant to the query.
  The results should be a list of strings.
  `,
});

const aiPoweredSearchFlow = ai.defineFlow(
  {
    name: 'aiPoweredSearchFlow',
    inputSchema: AIPoweredSearchInputSchema,
    outputSchema: AIPoweredSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
