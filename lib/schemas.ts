
import { z } from 'zod';

export const SlideSchema = z.object({
    title: z.string().optional().default('Untitled Slide'),
    content_html: z.string().optional().default('<p>No content</p>'),
});

export const NodeSchema = z.object({
    id: z.string().optional().default('0'),
    label: z.string().optional().default('Node'),
    type: z.string().optional(),
    meta: z.any().optional(),
});

export const EdgeSchema = z.object({
    id: z.string().optional().default('e0'),
    source: z.string().optional().default('0'),
    target: z.string().optional().default('0'),
    label: z.string().optional(),
});

export const FieldSchema = z.object({
    name: z.string().optional().default('unnamed'),
    type: z.string().optional().default('string'),
    nullable: z.boolean().optional(),
    primary: z.boolean().optional(),
});

export const TableSchema = z.object({
    name: z.string().optional().default('table'),
    fields: z.array(FieldSchema).optional().default([]),
    relations: z.array(z.any()).optional(),
});

export const MarketResearchSchema = z.object({
    TAM_usd: z.coerce.number().optional().default(0),
    SAM_usd: z.coerce.number().optional().default(0),
    SOM_usd: z.coerce.number().optional().default(0),
    channels: z.array(z.string()).optional().default([]),
    comps: z.array(z.object({
        name: z.string().optional().default('Competitor'),
        desc: z.string().optional().default('Description'),
        why: z.string().optional(),
    })).optional().default([]),
});

export const CompetitorSchema = z.object({
    name: z.string().optional().default('Competitor'),
    strength: z.string().optional().default('Strength'),
    weakness: z.string().optional().default('Weakness'),
    url: z.string().optional(),
});

export const RiskSchema = z.object({
    risk: z.string().optional().default('Risk'),
    likelihood: z.string().optional().default('med'),
    impact: z.string().optional().default('med'),
    mitigation: z.string().optional().default('Mitigation'),
});

export const InvestmentAskSchema = z.object({
    amount_usd: z.coerce.number().optional().default(0),
    use_of_funds: z.array(z.object({
        area: z.string().optional().default('Area'),
        percent: z.coerce.number().optional().default(0),
        amount: z.coerce.number().optional(),
    })).optional().default([]),
    projected_metrics: z.array(z.object({
        year: z.coerce.number().optional().default(2025),
        rev: z.coerce.number().optional().default(0),
        users: z.coerce.number().optional().default(0),
    })).optional().default([]),
});

export const TargetAudienceSchema = z.object({
    personaName: z.string().optional().default('Persona'),
    ageRange: z.string().optional().default('Unknown'),
    jobs: z.array(z.string()).optional().default([]),
    pains: z.array(z.string()).optional().default([]),
    solutions: z.array(z.string()).optional().default([]),
});

export const SurveyQuestionSchema = z.object({
    q_type: z.enum(['text', 'mcq', 'rating']).optional().default('text'),
    question: z.string().optional().default('Question'),
    options: z.array(z.string()).optional(),
});

export const SurveySchema = z.object({
    title: z.string().optional().default('Survey'),
    questions: z.array(SurveyQuestionSchema).optional().default([]),
});

export const MarketValueSchema = z.object({
    TAM: z.string().optional(),
    SAM: z.string().optional(),
    SOM: z.string().optional(),
    uniqueness: z.string().optional(),
    barrierToEntry: z.string().optional(),
    phillyConnection: z.string().optional(),
});

export const RiskDetailSchema = z.object({
    category: z.string().optional().default('Risk'),
    topRisks: z.array(z.string()).optional().default([]),
    mitigation: z.string().optional(),
});

export const InvestmentMilestoneSchema = z.object({
    milestone: z.string().optional().default('Milestone'),
    timeline: z.string().optional().default('TBD'),
});

export const RiskInvestmentSchema = z.object({
    businessRisks: z.array(RiskDetailSchema).optional().default([]),
    technicalRisks: z.array(RiskDetailSchema).optional().default([]),
    milestones: z.array(InvestmentMilestoneSchema).optional().default([]),
    gtmChannel: z.string().optional(),
});

export const NotionExportSchema = z.object({
    executiveSummary: z.string().optional(),
    keyFindings: z.string().optional(),
    risksSummary: z.string().optional(),
});

export const ArtifactsSchema = z.object({
    title: z.string().optional().default('Startup Idea'),
    summary: z.string().optional().default('No summary available.'),
    systemArchitecture: z.object({
        nodes: z.array(NodeSchema).optional().default([]),
        edges: z.array(EdgeSchema).optional().default([]),
    }).optional().default({ nodes: [], edges: [] }),
    databaseSchema: z.object({
        tables: z.array(TableSchema).optional().default([]),
    }).optional().default({ tables: [] }),
    pitchDeck: z.array(SlideSchema).optional().default([]),
    uiMockup: z.object({
        html: z.string().optional().default('<div class="p-4">No mockup generated</div>'),
    }).optional().default({ html: '<div class="p-4">No mockup generated</div>' }),
    marketResearch: MarketResearchSchema.optional().default({
        TAM_usd: 0,
        SAM_usd: 0,
        SOM_usd: 0,
        channels: [],
        comps: []
    }),
    marketValueAnalysis: MarketValueSchema.optional().default({}),
    riskInvestment: RiskInvestmentSchema.optional().default({
        businessRisks: [],
        technicalRisks: [],
        milestones: [],
        gtmChannel: 'N/A'
    }),
    notionExport: NotionExportSchema.optional().default({}),
    competitors: z.array(CompetitorSchema).optional().default([]),
    riskAnalysis: z.array(RiskSchema).optional().default([]),
    uniqueness: z.string().optional().default(''),
    investmentAsk: InvestmentAskSchema.optional().default({
        amount_usd: 0,
        use_of_funds: [],
        projected_metrics: []
    }),
    targetAudience: z.array(TargetAudienceSchema).optional().default([]),
    survey: SurveySchema.optional().default({
        title: 'Market Survey',
        questions: []
    }),
    notionPageId: z.string().optional(),
});

export type Artifacts = z.infer<typeof ArtifactsSchema>;

