'use server';

/**
 * @fileOverview Analyzes user spending data to identify trends and generate a monthly spending report.
 *
 * - analyzeSpendingTrends - A function that analyzes spending trends and returns a report.
 * - AnalyzeSpendingTrendsInput - The input type for the analyzeSpendingTrends function.
 * - AnalyzeSpendingTrendsOutput - The return type for the analyzeSpendingTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSpendingTrendsInputSchema = z.object({
  spendingData: z
    .string()
    .describe(
      'A stringified JSON array of spending data. Each object in the array should contain fields like date, category, and amount.'
    ),
});
export type AnalyzeSpendingTrendsInput = z.infer<typeof AnalyzeSpendingTrendsInputSchema>;

const AnalyzeSpendingTrendsOutputSchema = z.object({
  report: z.string().describe('A detailed monthly spending report with identified trends.'),
});
export type AnalyzeSpendingTrendsOutput = z.infer<typeof AnalyzeSpendingTrendsOutputSchema>;

export async function analyzeSpendingTrends(
  input: AnalyzeSpendingTrendsInput
): Promise<AnalyzeSpendingTrendsOutput> {
  return analyzeSpendingTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSpendingTrendsPrompt',
  input: {schema: AnalyzeSpendingTrendsInputSchema},
  output: {schema: AnalyzeSpendingTrendsOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the following spending data and provide a detailed monthly spending report, highlighting any trends or areas where the user can save money.

Spending Data: {{{spendingData}}}

Report Format: Summarize key spending trends, identify areas of concern, and suggest actionable steps for improvement. The report should be easy to understand and helpful for the user to adjust their spending habits.
`,
});

const analyzeSpendingTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeSpendingTrendsFlow',
    inputSchema: AnalyzeSpendingTrendsInputSchema,
    outputSchema: AnalyzeSpendingTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
