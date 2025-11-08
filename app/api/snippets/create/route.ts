import { NextRequest, NextResponse } from 'next/server';
import { getIndex } from '@/lib/pinecone';
import { createEmbedding } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { topic, response, category, keywords } = await request.json();

    if (!topic || !response || !category) {
      return NextResponse.json(
        { error: 'Topic, response, and category are required' },
        { status: 400 }
      );
    }

    // Generate unique ID
    const id = `custom-${Date.now()}`;
    
    // Create embedding for the new snippet
    const textToEmbed = `${topic}: ${response}`;
    const embedding = await createEmbedding(textToEmbed);

    // Store in Pinecone
    const index = getIndex();
    await index.upsert([{
      id,
      values: embedding,
      metadata: {
        topic,
        response,
        category,
        usage_count: 0,
        keywords: keywords || []
      }
    }]);

    return NextResponse.json({ 
      success: true,
      snippet: { id, topic, response, category, usage_count: 0, keywords }
    });
  } catch (error) {
    console.error('Error creating snippet:', error);
    return NextResponse.json(
      { error: 'Failed to create snippet' },
      { status: 500 }
    );
  }
}