import { ArtifactsSchema, Artifacts } from './schemas';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp';

if (!GEMINI_API_KEY) {
  console.warn('Missing GEMINI_API_KEY environment variable');
}

// Helper to call Google Gemini API
async function callGemini(prompt: string, jsonMode: boolean = false): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: prompt }]
      }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 8192,
        responseMimeType: jsonMode ? 'application/json' : 'text/plain',
      }
    }),
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(`Gemini API Error (${response.status}): ${errBody}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error('No text generated from Gemini API');
  }

  return text;
}

// Helper function to repair common JSON issues
function repairJSON(jsonStr: string): string {
  // Remove trailing commas before closing brackets/braces
  jsonStr = jsonStr.replace(/,(\s*[}\]])/g, '$1');

  // Fix unclosed strings (basic attempt)
  const openQuotes = (jsonStr.match(/"/g) || []).length;
  if (openQuotes % 2 !== 0) {
    jsonStr += '"';
  }

  // Try to close unclosed objects/arrays
  const openBraces = (jsonStr.match(/\{/g) || []).length;
  const closeBraces = (jsonStr.match(/\}/g) || []).length;
  const openBrackets = (jsonStr.match(/\[/g) || []).length;
  const closeBrackets = (jsonStr.match(/\]/g) || []).length;

  // Add missing closing brackets/braces
  for (let i = 0; i < openBrackets - closeBrackets; i++) {
    jsonStr += ']';
  }
  for (let i = 0; i < openBraces - closeBraces; i++) {
    jsonStr += '}';
  }

  return jsonStr;
}

export async function generateArtifacts(idea: string): Promise<Artifacts> {
  console.log('Generating artifacts for:', idea);

  const prompt = `Create a complete JSON object for this startup idea: "${idea}"

Return ONLY this exact JSON structure (no markdown, no explanations). Ensure the content is detailed, professional, and investor-ready.

{
  "title": "catchy startup name",
  "summary": "2-3 sentence executive summary",
  "systemArchitecture": {
    "nodes": [
      {"id": "1", "label": "Frontend", "type": "client"},
      {"id": "2", "label": "API", "type": "server"},
      {"id": "3", "label": "Database", "type": "storage"},
      {"id": "4", "label": "Cache", "type": "storage"},
      {"id": "5", "label": "Queue", "type": "service"}
    ],
    "edges": [
      {"id": "e1", "source": "1", "target": "2", "label": "HTTP"},
      {"id": "e2", "source": "2", "target": "3", "label": "SQL"},
      {"id": "e3", "source": "2", "target": "4", "label": "Redis"},
      {"id": "e4", "source": "2", "target": "5", "label": "Jobs"}
    ]
  },
  "databaseSchema": {
    "tables": [
      {"name": "users", "fields": [{"name": "id", "type": "uuid"}, {"name": "email", "type": "string"}]},
      {"name": "products", "fields": [{"name": "id", "type": "uuid"}, {"name": "name", "type": "string"}]}
    ]
  },
  "pitchDeck": [
    {"title": "Problem", "content_html": "<p>What problem does this solve?</p>"},
    {"title": "Solution", "content_html": "<p>How does it solve it?</p>"},
    {"title": "Market", "content_html": "<p>Who are the customers?</p>"},
    {"title": "Product", "content_html": "<p>What is the product?</p>"},
    {"title": "Traction", "content_html": "<p>Any early wins?</p>"},
    {"title": "Business Model", "content_html": "<p>How do we make money?</p>"},
    {"title": "Competition", "content_html": "<p>Who else is doing this?</p>"},
    {"title": "Ask", "content_html": "<p>What do we need?</p>"}
  ],
  "uiMockup": {"html": "<div class='p-8 bg-white rounded-lg shadow'><h1 class='text-2xl font-bold'>Welcome</h1><p>Simple UI mockup</p></div>"},
  "marketResearch": {
    "TAM_usd": 10000000000,
    "SAM_usd": 1000000000,
    "SOM_usd": 100000000,
    "channels": ["SEO", "Social Media", "Paid Ads"],
    "comps": [
      {"name": "Competitor A", "desc": "Market leader"},
      {"name": "Competitor B", "desc": "Fast growing startup"}
    ]
  },
  "marketValueAnalysis": {
    "TAM": "Detailed TAM description with numbers",
    "SAM": "Detailed SAM description with numbers",
    "SOM": "Detailed SOM description with numbers",
    "uniqueness": "Detailed USP description",
    "barrierToEntry": "Description of moat/barriers",
    "phillyConnection": "Relevance to Philadelphia market (optional)"
  },
  "riskInvestment": {
    "businessRisks": [
      {"category": "Data Liability", "topRisks": ["Risk 1"], "mitigation": "Mitigation strategy"}
    ],
    "technicalRisks": [
      {"category": "LLM Hallucination", "topRisks": ["Risk 1"], "mitigation": "Mitigation strategy"}
    ],
    "milestones": [
      {"milestone": "Achieve Technical Validation", "timeline": "6 Months"}
    ],
    "gtmChannel": "Strategy for GTM"
  },
  "notionExport": {
    "executiveSummary": "Detailed executive summary",
    "keyFindings": "Key findings bullet points",
    "risksSummary": "Summary of risks and mitigations"
  },
  "competitors": [
    {"name": "Competitor 1", "strength": "Brand recognition", "weakness": "High prices"},
    {"name": "Competitor 2", "strength": "Technology", "weakness": "Poor UX"}
  ],
  "riskAnalysis": [
    {"risk": "Market adoption", "likelihood": "med", "impact": "high", "mitigation": "MVP testing"},
    {"risk": "Competition", "likelihood": "high", "impact": "med", "mitigation": "Differentiation"}
  ],
  "uniqueness": "Our unique value proposition is X, Y, and Z which competitors do not offer.",
  "investmentAsk": {
    "amount_usd": 500000,
    "use_of_funds": [
      {"area": "Product Development", "percent": 50},
      {"area": "Marketing", "percent": 30},
      {"area": "Operations", "percent": 20}
    ],
    "projected_metrics": [
      {"year": 2025, "rev": 500000, "users": 5000},
      {"year": 2026, "rev": 2000000, "users": 20000},
      {"year": 2027, "rev": 5000000, "users": 50000}
    ]
  },
  "targetAudience": [
    {
      "personaName": "Tech Professional",
      "ageRange": "25-40",
      "jobs": ["Software Engineer", "Product Manager"],
      "pains": ["Time constraints", "Information overload"],
      "solutions": ["Automation", "Simplification"]
    }
  ],
  "survey": {
    "title": "Customer Feedback Survey",
    "questions": [
      {"q_type": "text", "question": "What is your biggest pain point?"},
      {"q_type": "rating", "question": "How likely are you to use this product?"},
      {"q_type": "mcq", "question": "What features matter most?", "options": ["Speed", "Price", "Quality"]}
    ]
  }
}`;

  let rawOutput = await callGemini(prompt, true);
  console.log('Gemini Raw Output Length:', rawOutput.length);

  // 1. Try to parse directly first (common with responseMimeType: 'application/json')
  try {
    const json = JSON.parse(rawOutput);
    // If successful, we can skip regex extraction
    // But we still need to validate against schema later
    return validateAndReturn(json);
  } catch (e) {
    // Not valid JSON as-is, try extraction
  }

  // 2. Extract JSON using regex if direct parse failed
  let jsonMatch = rawOutput.match(/```json\s*([\s\S]*?)\s*```/);
  if (!jsonMatch) {
    jsonMatch = rawOutput.match(/```\s*([\s\S]*?)\s*```/);
  }
  if (!jsonMatch) {
    // Try to find the first { and last }
    const firstOpen = rawOutput.indexOf('{');
    const lastClose = rawOutput.lastIndexOf('}');
    if (firstOpen !== -1 && lastClose !== -1 && lastClose > firstOpen) {
      jsonMatch = [rawOutput.substring(firstOpen, lastClose + 1), rawOutput.substring(firstOpen, lastClose + 1)];
    }
  }

  if (jsonMatch) {
    rawOutput = jsonMatch[1] || jsonMatch[0];
    // Remove any remaining markdown artifacts just in case
    rawOutput = rawOutput.replace(/```json|```/g, '').trim();
  }

  try {
    // Try to repair the JSON first
    const repairedOutput = repairJSON(rawOutput);
    const json = JSON.parse(repairedOutput);

    return validateAndReturn(json);
  } catch (error: any) {
    console.error('JSON Parse/Validation Error:', error);

    // Log detailed Zod errors if available
    if (error.issues) {
      console.error('Zod Validation Issues:', JSON.stringify(error.issues, null, 2));
    }

    console.log('Raw Output (first 500 chars):', rawOutput.substring(0, 500));
    console.log('Raw Output (last 500 chars):', rawOutput.substring(Math.max(0, rawOutput.length - 500)));

    // If repair failed, throw a helpful error
    throw new Error(`Failed to generate valid artifacts: ${error.message}. The AI response might be malformed or safety-filtered.`);
  }
}

function validateAndReturn(json: any): Artifacts {
  // Clean up survey questions - remove any with invalid q_type
  if (json.survey?.questions) {
    json.survey.questions = json.survey.questions.filter((q: any) =>
      ['text', 'mcq', 'rating'].includes(q.q_type)
    );
  }

  return ArtifactsSchema.parse(json);
}

export async function generateUIHtml(description: string): Promise<string> {
  const prompt = `Generate HTML with Tailwind CSS for: "${description}"
Return ONLY the HTML code (a <div> fragment). No markdown, no explanations.`;

  let rawOutput = await callGemini(prompt);

  const htmlMatch =
    rawOutput.match(/```html([\s\S]*?)```/) ||
    rawOutput.match(/<div[\s\S]*<\/div>/) ||
    rawOutput.match(/<section[\s\S]*<\/section>/);

  if (htmlMatch) {
    return htmlMatch[0].replace(/```html|```/g, '');
  }

  return rawOutput;
}
