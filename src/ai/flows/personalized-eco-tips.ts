
'use server';
/**
 * @fileOverview A personalized eco-tip generation AI agent.
 *
 * - getPersonalizedEcoTip - A function that handles the eco-tip generation process.
 * - PersonalizedEcoTipInput - The input type for the getPersonalizedEcoTip function.
 * - PersonalizedEcoTipOutput - The return type for the getPersonalizedEcoTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedEcoTipInputSchema = z.object({
  location: z.string().describe('The user\'s geographical location.'),
  completedQuests: z.array(z.string()).describe('A list of quests the user has already completed.'),
});
export type PersonalizedEcoTipInput = z.infer<typeof PersonalizedEcoTipInputSchema>;

const PersonalizedEcoTipOutputSchema = z.object({
  tip: z.string().describe('A short, actionable eco-friendly tip.'),
  explanation: z.string().describe('A brief explanation of why this tip is beneficial for the environment.'),
});
export type PersonalizedEcoTipOutput = z.infer<typeof PersonalizedEcoTipOutputSchema>;

export async function getPersonalizedEcoTip(input: PersonalizedEcoTipInput): Promise<PersonalizedEcoTipOutput> {
  return personalizedEcoTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedEcoTipPrompt',
  input: {schema: PersonalizedEcoTipInputSchema},
  output: {schema: PersonalizedEcoTipOutputSchema},
  model: 'googleai/gemini-1.5-flash',
  prompt: `You are an expert environmentalist who provides actionable, personalized, and location-specific eco-friendly tips.

Based on the user's profile below, generate a new, unique, and insightful tip. Avoid generic advice. The tip should be relevant to their location and should not be directly related to the quests they have already completed.

User Profile:
- Location: {{{location}}}
- Completed Quests:
{{#each completedQuests}}
- {{{this}}}
{{/each}}

Generate a concise, actionable tip and a brief explanation of its positive environmental impact.`,
});

const personalizedEcoTipFlow = ai.defineFlow(
  {
    name: 'personalizedEcoTipFlow',
    inputSchema: PersonalizedEcoTipInputSchema,
    outputSchema: PersonalizedEcoTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
