import { Client } from '@notionhq/client';
import { Artifacts } from './schemas';

const NOTION_API_KEY = process.env.NOTION_API_KEY;
const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID;

if (!NOTION_API_KEY) {
    console.warn('Missing NOTION_API_KEY environment variable');
}

if (!NOTION_DATABASE_ID) {
    console.warn('Missing NOTION_DATABASE_ID environment variable');
}

const notion = NOTION_API_KEY ? new Client({ auth: NOTION_API_KEY }) : null;

export async function saveToNotion(artifacts: Artifacts, ideaPrompt: string): Promise<string | null> {
    if (!notion || !NOTION_DATABASE_ID) {
        console.log('Notion not configured, skipping save');
        return null;
    }

    try {
        const response = await notion.pages.create({
            parent: { database_id: NOTION_DATABASE_ID },
            properties: {
                'Name': {
                    title: [
                        {
                            text: {
                                content: artifacts.title,
                            },
                        },
                    ],
                },
                'Summary': {
                    rich_text: [
                        {
                            text: {
                                content: artifacts.notionExport?.executiveSummary || artifacts.summary,
                            },
                        },
                    ],
                },
                'Original Idea': {
                    rich_text: [
                        {
                            text: {
                                content: ideaPrompt,
                            },
                        },
                    ],
                },
                'TAM': {
                    number: artifacts.marketResearch.TAM_usd,
                },
                'SAM': {
                    number: artifacts.marketResearch.SAM_usd,
                },
                'SOM': {
                    number: artifacts.marketResearch.SOM_usd,
                },
                'Investment Ask': {
                    number: artifacts.investmentAsk.amount_usd,
                },
                'Status': {
                    select: {
                        name: 'Generated',
                    },
                },
            },
            children: [
                {
                    heading_2: {
                        rich_text: [{ text: { content: 'Executive Summary' } }],
                    },
                },
                {
                    paragraph: {
                        rich_text: [{ text: { content: artifacts.notionExport?.executiveSummary || artifacts.summary } }],
                    },
                },
                {
                    heading_2: {
                        rich_text: [{ text: { content: 'Key Findings' } }],
                    },
                },
                {
                    paragraph: {
                        rich_text: [{ text: { content: artifacts.notionExport?.keyFindings || 'N/A' } }],
                    },
                },
                {
                    heading_2: {
                        rich_text: [{ text: { content: 'Market Value Analysis' } }],
                    },
                },
                {
                    bulleted_list_item: {
                        rich_text: [{ text: { content: `TAM: ${artifacts.marketValueAnalysis?.TAM || 'N/A'}` } }],
                    },
                },
                {
                    bulleted_list_item: {
                        rich_text: [{ text: { content: `SAM: ${artifacts.marketValueAnalysis?.SAM || 'N/A'}` } }],
                    },
                },
                {
                    bulleted_list_item: {
                        rich_text: [{ text: { content: `SOM: ${artifacts.marketValueAnalysis?.SOM || 'N/A'}` } }],
                    },
                },
                {
                    bulleted_list_item: {
                        rich_text: [{ text: { content: `Uniqueness: ${artifacts.marketValueAnalysis?.uniqueness || 'N/A'}` } }],
                    },
                },
                {
                    heading_2: {
                        rich_text: [{ text: { content: 'Risks & Mitigation' } }],
                    },
                },
                {
                    paragraph: {
                        rich_text: [{ text: { content: artifacts.notionExport?.risksSummary || 'N/A' } }],
                    },
                },
            ],
        });

        console.log('Saved to Notion:', response.id);
        return response.id;
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error('Failed to save to Notion:', errorMessage);
        return null;
    }
}
