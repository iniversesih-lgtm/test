'use server';

/**
 * @fileOverview Generates personalized eco-tips for users based on their Eco-Profile and location.
 *
 * - getPersonalizedEcoTip - A function that returns a personalized eco-tip.
 * - PersonalizedEcoTipInput - The input type for the getPersonalizedEcoTip function.
 * - PersonalizedEcoTipOutput - The return type for the getPersonalizedEcoTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedEcoTipInputSchema = z.object({
  location: z
    .string()
    .describe('The location of the user, e.g., a state in India.'),
  completedQuests: z
    .array(z.string())
    .describe('List of completed quest names by the user.'),
  ecoScore: z.number().describe('The user EcoScore.'),
});
export type PersonalizedEcoTipInput = z.infer<typeof PersonalizedEcoTipInputSchema>;

const PersonalizedEcoTipOutputSchema = z.object({
  tip: z.string().describe('A personalized eco-tip for the user.'),
});
export type PersonalizedEcoTipOutput = z.infer<typeof PersonalizedEcoTipOutputSchema>;

export async function getPersonalizedEcoTip(
  input: PersonalizedEcoTipInput
): Promise<PersonalizedEcoTipOutput> {
  return personalizedEcoTipFlow(input);
}

const personalizedEcoTipPrompt = ai.definePrompt({
  name: 'personalizedEcoTipPrompt',
  input: {schema: PersonalizedEcoTipInputSchema},
  output: {schema: PersonalizedEcoTipOutputSchema},
  prompt: `You are an environmental assistant providing personalized eco-tips to users.

  Location: {{{location}}}
  Completed Quests: {{#if completedQuests}}{{#each completedQuests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
  EcoScore: {{{ecoScore}}}

  Generate a single, creative, actionable, and location-specific eco-tip that encourages the user to improve their environmental impact. The tip should align with local initiatives and user activity, and should be less than 20 words.
  `,
});

const personalizedEcoTipFlow = ai.defineFlow(
  {
    name: 'personalizedEcoTipFlow',
    inputSchema: PersonalizedEcoTipInputSchema,
    outputSchema: PersonalizedEcoTipOutputSchema,
  },
  async input => {
    const {output} = await personalizedEcoTipPrompt(input);
    return output!;
  }
);
