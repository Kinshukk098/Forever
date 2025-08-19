'use server';

/**
 * @fileOverview Generates a personalized love letter based on relationship milestones.
 *
 * - generateLoveLetter - A function that generates the love letter.
 * - GenerateLoveLetterInput - The input type for the generateLoveLetter function.
 * - GenerateLoveLetterOutput - The return type for the generateLoveLetter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLoveLetterInputSchema = z.object({
  milestones: z
    .string()
    .describe(
      'A description of relationship milestones and significant dates to personalize the love letter.'
    ),
  unlockDate: z
    .string()
    .describe('The date when the love letter should be unlocked.'),
});
export type GenerateLoveLetterInput = z.infer<typeof GenerateLoveLetterInputSchema>;

const GenerateLoveLetterOutputSchema = z.object({
  loveLetter: z.string().describe('The generated personalized love letter.'),
});
export type GenerateLoveLetterOutput = z.infer<typeof GenerateLoveLetterOutputSchema>;

export async function generateLoveLetter(input: GenerateLoveLetterInput): Promise<GenerateLoveLetterOutput> {
  return generateLoveLetterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLoveLetterPrompt',
  input: {schema: GenerateLoveLetterInputSchema},
  output: {schema: GenerateLoveLetterOutputSchema},
  prompt: `You are a romantic AI assistant that specializes in crafting personalized love letters.

  Based on the relationship milestones and the unlock date provided, generate a heartfelt and unique love letter.

  Relationship Milestones: {{{milestones}}}
  Unlock Date: {{{unlockDate}}}

  Love Letter:
  `,
});

const generateLoveLetterFlow = ai.defineFlow(
  {
    name: 'generateLoveLetterFlow',
    inputSchema: GenerateLoveLetterInputSchema,
    outputSchema: GenerateLoveLetterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
