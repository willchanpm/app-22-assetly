import { NextResponse } from 'next/server';
import { generateSmartSummary, FinancialOverviewData } from '@/lib/openai';

export async function POST(request: Request) {
  try {
    const data: FinancialOverviewData = await request.json();
    const summary = await generateSmartSummary(data);
    
    return NextResponse.json({ summary });
  } catch {
    return NextResponse.json({ error: "Summary unavailable. Please try again." }, { status: 502 });
  }
}
