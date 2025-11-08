export interface SmartSnippet {
  id: string;
  topic: string;
  response: string;
  category: 'amenity' | 'location' | 'service' | 'staff';
  usage_count: number;
  keywords?: string[];
  embedding?: number[];
}

export interface HotelSnippet {
  id: string;
  topic: string;
  response: string;
  category: string;
  usage_count: number;
  keywords: string[];
}

export interface AnalyzedReview {
  topics: string[];
  sentiment: 'positive' | 'negative' | 'neutral';
  keywords: string[];
  text: string;
}

export interface SnippetMatch {
  snippet: HotelSnippet;
  similarity_score: number;
  matched_keywords: string[];
  relevance: 'high' | 'medium' | 'low';
}

export interface AnalysisResult {
  analyzed_review: AnalyzedReview;
  matched_snippets: SnippetMatch[];
  processing_time: number;
}

export type LoadingState = 'idle' | 'analyzing' | 'matching' | 'complete' | 'error';

export interface ErrorState {
  message: string;
  type: 'api' | 'network' | 'validation' | 'unknown';
}

export interface BrandVoice {
  id: string;
  name: string;
  description: string;
  tone: 'professional' | 'friendly' | 'casual' | 'luxury' | 'boutique';
  adjectives: string[];
  sampleResponse: string;
}

export interface SnippetWithVoice extends SnippetMatch {
  adjustedResponse?: string;
  originalResponse: string;
}