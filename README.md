# Hotel Review Smart Snippet Matcher

A Next.js application that uses RAG (Retrieval-Augmented Generation) to match hotel guest reviews with appropriate response templates using OpenAI embeddings and Pinecone vector database.

## Features

- **AI-Powered Analysis**: Extracts topics and sentiment from hotel reviews using OpenAI GPT-3.5
- **Vector Search**: Uses OpenAI text-embedding-ada-002 and Pinecone for semantic similarity matching
- **Smart Response Templates**: Pre-built library of 25+ hotel response snippets for common issues
- **Real-time Matching**: Shows similarity scores and matched keywords for transparency
- **Modern UI**: Clean, minimal interface inspired by modern chat applications

## Setup

### 1. Environment Variables

Create a `.env.local` file in the root directory:

```env
# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Pinecone Configuration
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_INDEX_NAME=hotel-snippets
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Seed the Database

Run the seeding script to populate Pinecone with hotel response snippets:

```bash
npm run seed
```

This will:
- Create a Pinecone index if it doesn't exist
- Generate embeddings for 25+ hotel response templates
- Upload the vectors to Pinecone with metadata
- Provide progress updates and final statistics

### 4. Start Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Usage

1. **Try Sample Reviews**: Click on any of the provided sample reviews to test the system
2. **Custom Reviews**: Enter your own hotel review text in the input field
3. **Analyze**: Click the send button or press `⌘+Enter` to analyze
4. **Review Results**: View extracted topics, sentiment, and matched response templates with similarity scores

## Technology Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Framer Motion
- **AI/ML**: OpenAI GPT-3.5-turbo, text-embedding-ada-002
- **Vector Database**: Pinecone
- **Deployment**: Ready for Vercel deployment

## API Routes

- `POST /api/analyze-review` - Extracts topics and creates embeddings from review text
- `POST /api/snippets` - Finds matching response templates using vector similarity

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run seed` - Seed Pinecone database with snippets
- `npm run lint` - Run ESLint

## Sample Response Categories

The system includes responses for:
- **Amenity Issues**: WiFi, AC, room size, bed comfort, pool access
- **Service Problems**: Staff behavior, housekeeping, front desk delays
- **Location Concerns**: Street noise, construction, parking, distance to attractions
- **Facility Maintenance**: Elevator issues, gym equipment, lighting

Each response template includes:
- Professional, empathetic tone
- Specific solutions and remedies
- Compensation offers where appropriate
- Clear next steps for resolution
