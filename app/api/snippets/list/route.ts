import { NextResponse } from 'next/server';
import { getIndex } from '@/lib/pinecone';
import { HotelSnippet } from '@/lib/types';

export async function GET() {
  try {
    const index = getIndex();
    
    // Query all vectors from Pinecone
    const response = await index.query({
      vector: new Array(1536).fill(0), // Dummy vector
      topK: 10000, // Large number to get all snippets
      includeMetadata: true,
      includeValues: false
    });

    const snippets: HotelSnippet[] = response.matches?.map(match => ({
      id: match.id!,
      topic: match.metadata?.topic as string,
      response: match.metadata?.response as string,
      category: match.metadata?.category as string,
      usage_count: match.metadata?.usage_count as number,
      keywords: (match.metadata?.keywords as string[]) || []
    })) || [];

    return NextResponse.json({ snippets });
  } catch (error) {
    console.error('Error fetching snippets:', error);
    return NextResponse.json(
      { error: 'Failed to fetch snippets' },
      { status: 500 }
    );
  }
}