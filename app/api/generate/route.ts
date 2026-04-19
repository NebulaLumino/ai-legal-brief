import { NextRequest, NextResponse } from 'next/server';

function getClient() {
  const OpenAI = require('openai');
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://api.deepseek.com/v1',
  });
}

export async function POST(req: NextRequest) {
  try {
    const { caseType, jurisdiction, facts, documentType } = await req.json();
    if (!caseType || !facts) return NextResponse.json({ error: 'Case type and facts are required' }, { status: 400 });

    const client = getClient();

    const documentFormats: Record<string, string> = {
      brief: 'Draft a persuasive legal brief with: (1) Question Presented, (2) Brief Answer, (3) Statement of Facts, (4) Argument (with supporting reasoning), (5) Conclusion. Cite relevant legal principles.',
      motion: 'Draft a formal motion (Motion to Dismiss or Motion for Summary Judgment) including: caption, introduction, factual background, legal standard, argument, and prayer for relief.',
      memo: 'Draft a legal memorandum including: (1) Question Presented, (2) Short Answer, (3) Facts, (4) Discussion (analyzing applicable law), (5) Conclusion.',
      pleading: 'Draft a complaint or pleading including: caption, introduction, parties, factual allegations, causes of action (numbered), and prayer for relief.',
      response: 'Draft an opposition or response brief including: summary of argument, argument section responding to each point, and conclusion with requested relief.',
    };

    const systemPrompt = `You are an expert attorney and legal writer. Draft formal, well-structured legal documents following court conventions and legal writing best practices. Use proper legal citation style, precise language, and persuasive argumentation. IMPORTANT: Include a disclaimer that this is a draft and must be reviewed by a licensed attorney.`;

    const userPrompt = `Draft a ${documentType} for the following legal matter:\n\nCase Type/Matter: ${caseType}\nJurisdiction: ${jurisdiction || 'General / Federal'}\n\nKey Facts:\n${facts}\n\n${documentFormats[documentType] || documentFormats.brief}\n\nNote: Jurisdiction is ${jurisdiction || 'general — apply general legal principles'}.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.5,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
