import { NextRequest, NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
import { BrandVoice } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { originalResponse, brandVoice, topic } = await request.json();

    if (!originalResponse || !brandVoice) {
      return NextResponse.json(
        { error: 'Original response and brand voice are required' },
        { status: 400 }
      );
    }

    // If it's the default voice, return original response
    if (brandVoice.id === 'default') {
      return NextResponse.json({
        adjustedResponse: originalResponse,
        adjustmentMade: false
      });
    }

    const startTime = Date.now();

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a brand voice expert for a hotel. Adjust the provided hotel response to match the specified brand voice while maintaining the same core message, solutions, and compensation offers.

Brand Voice: ${brandVoice.name} - ${brandVoice.description}
Tone: ${brandVoice.tone}
Key Adjectives: ${brandVoice.adjectives.join(', ')}

Guidelines:
- Keep the same apology, solution, and compensation structure
- Adjust only the tone, word choice, and phrasing
- Maintain professional hospitality standards
- Don't change the factual content or offers
- Keep the response length similar
- Make it sound authentic to the brand voice

Return only the adjusted response text, nothing else.`
        },
        {
          role: 'user',
          content: `Original response for "${topic}":\n\n${originalResponse}`
        }
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    const adjustedResponse = completion.choices[0].message.content;
    if (!adjustedResponse) throw new Error('No response from OpenAI');

    const processingTime = Date.now() - startTime;

    return NextResponse.json({
      adjustedResponse: adjustedResponse.trim(),
      adjustmentMade: true,
      processingTime
    });

  } catch (error) {
    console.error('Error adjusting voice:', error);
    return NextResponse.json(
      { error: 'Failed to adjust brand voice' },
      { status: 500 }
    );
  }
}