import { NextResponse } from 'next/server';
import { generateUIHtml } from '@/lib/ai';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { prompt } = body;

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
        }

        const html = await generateUIHtml(prompt);

        return NextResponse.json({ html });
    } catch (error: any) {
        console.error('UI Generation error:', error);
        return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
    }
}
