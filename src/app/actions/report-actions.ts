'use server';

import { analyzeSpendingTrends } from '@/ai/flows/spending-trends-analysis';
import { transactions } from '@/lib/data';

export async function generateSpendingReport() {
  // In a real application, you would fetch the user's actual transaction data here.
  // For this demo, we're using mock data.
  const spendingData = JSON.stringify(transactions);

  try {
    const result = await analyzeSpendingTrends({ spendingData });
    return result;
  } catch (error) {
    console.error('Error generating spending report:', error);
    throw new Error('Failed to communicate with the AI service.');
  }
}
