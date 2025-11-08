import OpenAI from 'openai';

if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY is required');
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function createEmbedding(text: string): Promise<number[]> {
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-ada-002',
      input: text,
    });
    
    return response.data[0].embedding;
  } catch (error) {
    console.error('Error creating embedding:', error);
    throw new Error('Failed to create embedding');
  }
}

export async function extractTopicsFromReview(reviewText: string): Promise<string[]> {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a hotel review analyzer. Extract the main topics/issues mentioned in hotel reviews.
          
          Return only a JSON array of strings representing the key topics. Focus on:
          - Specific amenities (WiFi, pool, gym, etc.)
          - Service issues (staff, housekeeping, front desk)
          - Room problems (noise, size, cleanliness, AC, etc.)
          - Location concerns (transportation, attractions, noise)
          
          Example: ["loud street noise", "small room", "poor WiFi", "rude staff"]
          
          Keep topics concise and specific. Return only the JSON array, no other text.`
        },
        {
          role: 'user',
          content: reviewText
        }
      ],
      temperature: 0.3,
      max_tokens: 200,
    });

    const result = completion.choices[0].message.content;
    if (!result) throw new Error('No response from OpenAI');
    
    return JSON.parse(result);
  } catch (error) {
    console.error('Error extracting topics:', error);
    throw new Error('Failed to extract topics from review');
  }
}