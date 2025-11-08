import { NextRequest, NextResponse } from 'next/server';
import { getIndex } from '@/lib/pinecone';
import { createEmbedding } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { id, topic, response, category, keywords } = await request.json();

    if (!id || !topic || !response || !category) {
      return NextResponse.json(
        { error: 'ID, topic, response, and category are required' },
        { status: 400 }
      );
    }

    // Create new embedding for updated content
    const textToEmbed = `${topic}: ${response}`;
    const embedding = await createEmbedding(textToEmbed);

    // Get current usage count
    const index = getIndex();
    const current = await index.fetch([id]);
    const currentUsageCount = current.records?.[id]?.metadata?.usage_count as number || 0;

    // Update in Pinecone
    await index.upsert([{
      id,
      values: embedding,
      metadata: {
        topic,
        response,
        category,
        usage_count: currentUsageCount,
        keywords: keywords || []
      }
    }]);

    return NextResponse.json({ 
      success: true,
      snippet: { id, topic, response, category, usage_count: currentUsageCount, keywords }
    });
  } catch (error) {
    console.error('Error updating snippet:', error);
    return NextResponse.json(
      { error: 'Failed to update snippet' },
      { status: 500 }
    );
  }
}