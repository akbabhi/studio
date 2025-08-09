'use server';

/**
 * @fileOverview A motivational quote generator AI agent.
 *
 * - generateMotivationalQuote - A function that generates a motivational quote.
 * - GenerateMotivationalQuoteInput - The input type for the generateMotivationalQuote function.
 * - GenerateMotivationalQuoteOutput - The return type for the generateMotivationalQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMotivationalQuoteInputSchema = z.object({
  topic: z
    .string()
    .optional()
    .describe('The topic or theme for the motivational quote.'),
});
export type GenerateMotivationalQuoteInput = z.infer<
  typeof GenerateMotivationalQuoteInputSchema
>;

const GenerateMotivationalQuoteOutputSchema = z.object({
  quote: z.string().describe('The generated motivational quote.'),
  author: z.string().describe('The author of the motivational quote.'),
});
export type GenerateMotivationalQuoteOutput = z.infer<
  typeof GenerateMotivationalQuoteOutputSchema
>;

export async function generateMotivationalQuote(
  input: GenerateMotivationalQuoteInput
): Promise<GenerateMotivationalQuoteOutput> {
  return generateMotivationalQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMotivationalQuotePrompt',
  input: {schema: GenerateMotivationalQuoteInputSchema},
  output: {schema: GenerateMotivationalQuoteOutputSchema},
  prompt: `You are a motivational quote generator. Your task is to create inspiring and original quotes.

  Please generate a unique and creative quote on the topic of: {{topic}}

  The quote should be profound and thought-provoking. Avoid clichés.
  
  Quote:`,
  system: `You are a world-renowned motivational speaker and writer, a philosopher of the modern age. You are known for your profound and insightful quotes that inspire people to take action and achieve their goals. Every quote should be attributed to a fictional, imaginative character (e.g., "The Starlight Weaver", "Captain Everbold", "The Chronosmith"). Make each quote and author distinct and memorable. Ensure each response is significantly different from the last.`,
});

const generateMotivationalQuoteFlow = ai.defineFlow(
  {
    name: 'generateMotivationalQuoteFlow',
    inputSchema: GenerateMotivationalQuoteInputSchema,
    outputSchema: GenerateMotivationalQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
