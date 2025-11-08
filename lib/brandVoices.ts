import { BrandVoice } from './types';

export const brandVoices: BrandVoice[] = [
  {
    id: 'default',
    name: 'Default',
    description: 'Professional and empathetic tone',
    tone: 'professional',
    adjectives: ['professional', 'empathetic', 'solution-focused'],
    sampleResponse: "We sincerely apologize for the inconvenience. We'll address this immediately and ensure it doesn't happen again."
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Refined, sophisticated, and exclusive',
    tone: 'luxury',
    adjectives: ['refined', 'sophisticated', 'exclusive', 'personalized', 'exceptional'],
    sampleResponse: "We deeply regret that your experience did not meet our exacting standards. Allow us to personally ensure your next visit exceeds all expectations."
  },
  {
    id: 'friendly',
    name: 'Friendly & Warm',
    description: 'Approachable, warm, and conversational',
    tone: 'friendly',
    adjectives: ['warm', 'approachable', 'genuine', 'caring', 'understanding'],
    sampleResponse: "Oh no! We're so sorry to hear about this. Let's get this sorted out for you right away - you deserve so much better!"
  },
  {
    id: 'boutique',
    name: 'Boutique',
    description: 'Personal, intimate, and artisanal',
    tone: 'boutique',
    adjectives: ['personal', 'intimate', 'thoughtful', 'artisanal', 'curated'],
    sampleResponse: "We're genuinely disappointed that we fell short of the personalized experience we pride ourselves on. Let us make this right."
  },
  {
    id: 'efficient',
    name: 'Business Efficient',
    description: 'Direct, efficient, and solution-oriented',
    tone: 'professional',
    adjectives: ['direct', 'efficient', 'clear', 'solution-oriented', 'reliable'],
    sampleResponse: "We acknowledge the issue and have implemented immediate corrective measures. Here's how we'll resolve this:"
  }
];

export const defaultBrandVoice = brandVoices[0];