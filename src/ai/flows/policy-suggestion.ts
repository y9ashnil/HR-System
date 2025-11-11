'use server';
/**
 * @fileOverview An AI agent that suggests HR policies based on a text prompt.
 *
 * - suggestPolicies - A function that suggests HR policies based on a text prompt.
 * - PolicySuggestionInput - The input type for the suggestPolicies function.
 * - PolicySuggestionOutput - The return type for the suggestPolicies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PolicySuggestionInputSchema = z.object({
  prompt: z
    .string()
    .describe(
      'A text prompt describing the organization needs for HR policies.'
    ),
});
export type PolicySuggestionInput = z.infer<typeof PolicySuggestionInputSchema>;

const PolicySuggestionOutputSchema = z.object({
  policies: z
    .string()
    .describe('A list of HR policy suggestions tailored to the organization needs.'),
});
export type PolicySuggestionOutput = z.infer<typeof PolicySuggestionOutputSchema>;

export async function suggestPolicies(input: PolicySuggestionInput): Promise<PolicySuggestionOutput> {
  return suggestPoliciesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'policySuggestionPrompt',
  input: {schema: PolicySuggestionInputSchema},
  output: {schema: PolicySuggestionOutputSchema},
  prompt: `You are an expert HR policy advisor. Based on the following description of the organization's needs, suggest a list of HR policies.

Description: {{{prompt}}}`,
});

const suggestPoliciesFlow = ai.defineFlow(
  {
    name: 'suggestPoliciesFlow',
    inputSchema: PolicySuggestionInputSchema,
    outputSchema: PolicySuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
