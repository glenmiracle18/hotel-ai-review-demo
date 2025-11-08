import { NextRequest, NextResponse } from 'next/server';
import { extractTopicsFromReview, createEmbedding } from '@/lib/openai';
import { AnalyzedReview } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { reviewText } = await request.json();

    if (!reviewText || typeof reviewText !== 'string') {
      return NextResponse.json(
        { error: 'Review text is required' },
        { status: 400 }
      );
    }

    if (reviewText.length < 10) {
      return NextResponse.json(
        { error: 'Review text must be at least 10 characters long' },
        { status: 400 }
      );
    }

    if (reviewText.length > 2000) {
      return NextResponse.json(
        { error: 'Review text must be less than 2000 characters' },
        { status: 400 }
      );
    }

    const startTime = Date.now();

    // Extract topics and create embedding in parallel
    const [topics, embedding] = await Promise.all([
      extractTopicsFromReview(reviewText),
      createEmbedding(reviewText)
    ]);

    // Simple sentiment analysis based on common negative/positive keywords
    const negativeWords = ['bad', 'terrible', 'awful', 'worst', 'horrible', 'disgusting', 'dirty', 'rude', 'uncomfortable', 'noisy', 'broken', 'disappointing'];
    const positiveWords = ['great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'clean', 'comfortable', 'friendly', 'helpful', 'perfect', 'beautiful'];
    
    const lowerText = reviewText.toLowerCase();
    const negativeScore = negativeWords.reduce((score, word) => 
      score + (lowerText.includes(word) ? 1 : 0), 0
    );
    const positiveScore = positiveWords.reduce((score, word) => 
      score + (lowerText.includes(word) ? 1 : 0), 0
    );
    
    let sentiment: 'positive' | 'negative' | 'neutral' = 'neutral';
    if (negativeScore > positiveScore) sentiment = 'negative';
    else if (positiveScore > negativeScore) sentiment = 'positive';

    // Extract keywords from topics and review text
    const keywords = [
      ...topics,
      ...reviewText.toLowerCase().match(/\b\w{4,}\b/g)?.slice(0, 10) || []
    ].filter((keyword, index, arr) => arr.indexOf(keyword) === index);

    const analyzedReview: AnalyzedReview = {
      topics,
      sentiment,
      keywords,
      text: reviewText
    };

    const processingTime = Date.now() - startTime;

    return NextResponse.json({
      analyzed_review: analyzedReview,
      embedding,
      processing_time: processingTime
    });

  } catch (error) {
    console.error('Error analyzing review:', error);
    return NextResponse.json(
      { error: 'Failed to analyze review' },
      { status: 500 }
    );
  }
}