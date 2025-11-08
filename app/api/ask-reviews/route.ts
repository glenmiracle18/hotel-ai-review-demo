import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Mock review data - in a real implementation, this would come from your database
const MOCK_REVIEWS = [
  {
    id: '1',
    content: 'The breakfast was absolutely amazing! They had a wide variety of options including fresh fruits, pastries, and hot dishes. The staff was very attentive and refilled everything quickly.',
    hotel: 'Grand Palace Hotel',
    rating: 5,
    date: '2024-01-15',
  },
  {
    id: '2',
    content: 'Room service was excellent, but the breakfast buffet was disappointing. Limited options and everything seemed to sit out too long.',
    hotel: 'Ocean View Resort',
    rating: 3,
    date: '2024-01-20',
  },
  {
    id: '3',
    content: 'Customer service here is top-notch. The front desk staff went above and beyond to help us with directions and restaurant recommendations.',
    hotel: 'City Center Inn',
    rating: 5,
    date: '2024-01-22',
  },
  {
    id: '4',
    content: 'The breakfast was terrible - cold eggs, stale pastries, and the coffee was awful. Would not recommend staying here if breakfast is important to you.',
    hotel: 'Mountain Lodge',
    rating: 2,
    date: '2024-01-25',
  },
  {
    id: '5',
    content: 'Great location and friendly staff. The breakfast had good variety and quality. Clean rooms and excellent housekeeping service.',
    hotel: 'Riverside Boutique',
    rating: 4,
    date: '2024-01-28',
  },
];

function searchReviews(question: string, selectedHotels: string[]) {
  // Simple keyword-based search - in a real implementation, you'd use vector embeddings
  const keywords = question.toLowerCase().split(' ').filter(word => word.length > 2);
  
  let relevantReviews = MOCK_REVIEWS;
  
  // Filter by selected hotels
  if (!selectedHotels.includes('all')) {
    const hotelNames = selectedHotels.map(id => {
      const hotelMap: Record<string, string> = {
        'grand-palace': 'Grand Palace Hotel',
        'ocean-view': 'Ocean View Resort',
        'city-center': 'City Center Inn',
        'mountain-lodge': 'Mountain Lodge',
        'riverside': 'Riverside Boutique',
        'downtown': 'Downtown Suites',
      };
      return hotelMap[id];
    }).filter(Boolean);
    
    relevantReviews = relevantReviews.filter(review => 
      hotelNames.includes(review.hotel)
    );
  }
  
  // Score reviews based on keyword matches
  const scoredReviews = relevantReviews.map(review => {
    const content = review.content.toLowerCase();
    let score = 0;
    const highlightedSentences: string[] = [];
    
    keywords.forEach(keyword => {
      const matches = (content.match(new RegExp(keyword, 'g')) || []).length;
      score += matches;
      
      if (matches > 0) {
        // Find sentences containing the keyword
        const sentences = review.content.split(/[.!?]+/);
        sentences.forEach(sentence => {
          if (sentence.toLowerCase().includes(keyword) && !highlightedSentences.includes(sentence.trim())) {
            highlightedSentences.push(sentence.trim());
          }
        });
      }
    });
    
    return {
      ...review,
      relevanceScore: score / keywords.length / 10, // Normalize score
      highlightedSentences,
    };
  });
  
  // Return only reviews with relevance score > 0, sorted by score
  return scoredReviews
    .filter(review => review.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 10); // Limit to top 10 results
}

export async function POST(request: NextRequest) {
  try {
    const { question, selectedHotels, conversationHistory } = await request.json();

    if (!question || question.trim().length === 0) {
      return NextResponse.json(
        { error: 'Question is required' },
        { status: 400 }
      );
    }

    // Search for relevant reviews
    const matchedReviews = searchReviews(question, selectedHotels || ['all']);

    // Create context for OpenAI
    const reviewsContext = matchedReviews.map(review => 
      `Hotel: ${review.hotel} (${review.rating}/5 stars)\nReview: ${review.content}\n`
    ).join('\n');

    // Build conversation context
    const conversationContext = conversationHistory
      ? conversationHistory.slice(-6).map((msg: any) => 
          `${msg.type === 'user' ? 'User' : 'Assistant'}: ${msg.content}`
        ).join('\n')
      : '';

    // Generate AI response
    const systemPrompt = `You are a helpful assistant analyzing hotel reviews. Based on the matched reviews provided, answer the user's question in a conversational and informative way. 

Guidelines:
- Provide specific insights from the reviews
- Mention hotels by name when relevant
- Be concise but thorough
- If no reviews match well, politely say so
- Maintain conversation context if provided

Matched Reviews:
${reviewsContext}

${conversationContext ? `Previous conversation:\n${conversationContext}\n` : ''}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: question },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || 
      "I couldn't generate a response. Please try again.";

    return NextResponse.json({
      response,
      matchedReviews: matchedReviews.slice(0, 5), // Return top 5 for display
    });

  } catch (error) {
    console.error('Ask reviews API error:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your question' },
      { status: 500 }
    );
  }
}