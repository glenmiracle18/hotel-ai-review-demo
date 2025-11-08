import { Pinecone } from '@pinecone-database/pinecone';

if (!process.env.PINECONE_API_KEY) {
  throw new Error('PINECONE_API_KEY is required');
}

if (!process.env.PINECONE_INDEX_NAME) {
  throw new Error('PINECONE_INDEX_NAME is required');
}

export const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

export const PINECONE_INDEX_NAME = process.env.PINECONE_INDEX_NAME;

export const getIndex = () => {
  return pinecone.index(PINECONE_INDEX_NAME);
};

export const VECTOR_DIMENSION = 1536; // OpenAI text-embedding-ada-002 dimension