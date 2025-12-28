import { NextResponse } from 'next/server';
import { generateArtifacts } from '@/lib/ai';
import { saveToNotion } from '@/lib/notion';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { idea } = body;

    if (!idea) {
      return NextResponse.json({ error: 'Idea is required' }, { status: 400 });
    }

    // Generate artifacts using Gemini API
    const artifacts = await generateArtifacts(idea);

    // Save to Notion (optional - will skip if not configured)
    const notionPageId = await saveToNotion(artifacts, idea);
    if (notionPageId) {
      console.log('Saved to Notion page:', notionPageId);
    }

    // Return artifacts directly
    return NextResponse.json({
      id: Date.now().toString(),
      artifacts,
      notionPageId // Include Notion page ID if saved
    });
  } catch (error: any) {
    console.error('Generation error:', error);
    return NextResponse.json({
      error: error.message || 'Internal server error',
      details: error.issues || undefined // Include Zod issues if present
    }, { status: 500 });
  }
}
