import OpenAI from 'openai';

export interface FinancialOverviewData {
  netWorth: number;
  totalAssets: number;
  totalLiabilities: number;
  monthlyCashFlow: number;
  assetTypes: { type: string; total: number }[];
  currency: { code: string; symbol: string };
}

export async function generateSmartSummary(data: FinancialOverviewData): Promise<string> {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const prompt = `
    Provide a concise 2-3 sentence summary of this financial overview:
    - Net Worth: ${data.currency.symbol}${data.netWorth.toLocaleString()}
    - Total Assets: ${data.currency.symbol}${data.totalAssets.toLocaleString()}
    - Total Liabilities: ${data.currency.symbol}${data.totalLiabilities.toLocaleString()}
    - Monthly Cash Flow: ${data.currency.symbol}${data.monthlyCashFlow.toLocaleString()}
    - Asset Breakdown (property is net equity after mortgage and offset): ${data.assetTypes.map(a => 
      `${a.type}: ${data.currency.symbol}${a.total.toLocaleString()}`
    ).join(', ')}

    Describe this snapshot only. Do not infer trends or provide investment advice. Use a professional but approachable tone.
  `;

  const completion = await openai.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: process.env.OPENAI_MODEL || "gpt-5.4-mini",
  });

  const summary = completion.choices[0].message.content;
  if (!summary) throw new Error("Empty summary");
  return summary;
}
