import { NextResponse } from 'next/server';
import { buildPlan } from '@/lib/generator';

export async function POST(request: Request) {
  try {
    const { toolName } = await request.json();

    if (!toolName || typeof toolName !== 'string') {
      return NextResponse.json(
        { error: 'toolName is required and must be a string.' },
        { status: 400 }
      );
    }

    const plan = buildPlan(toolName);
    return NextResponse.json(plan);
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Unable to generate plan. Please check the payload.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
