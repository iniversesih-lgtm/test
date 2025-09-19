'use server';
/**
 * @fileOverview An AI agent for analyzing waste items from images.
 *
 * - analyzeItem - A function that handles the item analysis process.
 * - AnalyzeItemInput - The input type for the analyzeItem function.
 * - AnalyzeItemOutput - The return type for the analyzeItem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeItemInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a waste item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeItemInput = z.infer<typeof AnalyzeItemInputSchema>;

const AnalyzeItemOutputSchema = z.object({
  itemName: z.string().describe("The name of the identified item. e.g., 'Plastic Bottle', 'Apple Core', 'Phone'."),
  isBiodegradable: z.boolean().describe("Whether the item is biodegradable or not."),
  disposalInstructions: z.string().describe("Short, clear instructions on how to properly dispose of the item. e.g., 'This belongs in the e-waste recycling bin.'"),
});
export type AnalyzeItemOutput = z.infer<typeof AnalyzeItemOutputSchema>;


export async function analyzeItem(input: AnalyzeItemInput): Promise<AnalyzeItemOutput> {
    return analyzeItemFlow(input);
}


const prompt = ai.definePrompt({
  name: 'analyzeItemPrompt',
  input: {schema: AnalyzeItemInputSchema},
  output: {schema: AnalyzeItemOutputSchema},
  model: 'googleai/gemini-1.5-flash',
  prompt: `You are an expert in waste management and recycling. Your task is to analyze the provided image of an item and provide clear disposal instructions.

Analyze the image and identify the main object.
Determine if the object is biodegradable or non-biodegradable.
Provide a short, one-sentence instruction on how to dispose of it correctly.

Examples:
- Image of a plastic bottle: { itemName: 'Plastic Bottle', isBiodegradable: false, disposalInstructions: 'Rinse and place it in the plastic recycling bin.' }
- Image of an apple core: { itemName: 'Apple Core', isBiodegradable: true, disposalInstructions: 'Place it in the compost bin.' }
- Image of a battery: { itemName: 'Battery', isBiodegradable: false, disposalInstructions: 'Take this to a designated battery recycling point.' }

Photo: {{media url=photoDataUri}}`,
});

const analyzeItemFlow = ai.defineFlow(
  {
    name: 'analyzeItemFlow',
    inputSchema: AnalyzeItemInputSchema,
    outputSchema: AnalyzeItemOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
