# Hotel Review Smart Snippet Matcher

A powerful AI-driven platform for hotel administrators to analyze guest reviews and find matching response templates, plus a conversational interface to query review data using natural language.

## Features

### 🔍 Smart Snippet Matcher
- **AI-Powered Analysis**: Automatically extracts topics and sentiment from guest reviews
- **Vector Similarity Matching**: Uses OpenAI embeddings and Pinecone for semantic search
- **Brand Voice Customization**: 5 different response tones (Professional, Friendly, Empathetic, etc.)
- **Real-time Processing**: Fast analysis with processing time metrics
- **Template Management**: Full CRUD operations for response snippets

### 💬 Ask Reviews Anything
- **Natural Language Queries**: Chat interface to explore review data
- **Smart Follow-up Questions**: Context-aware suggestions for deeper insights
- **Hotel Filtering**: Query specific properties or all hotels
- **Markdown Responses**: Rich formatted answers with tables for comparisons
- **Admin-Focused Insights**: Questions tailored for operational improvements

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui with custom theming
- **Animations**: Framer Motion for smooth interactions
- **AI/ML**: OpenAI GPT-3.5-turbo, text-embedding-ada-002
- **Vector Database**: Pinecone for semantic search
- **Styling**: Custom oklch color space theming, dashed borders, minimal design

## Getting Started

### Prerequisites

- Node.js 18+
- OpenAI API key
- Pinecone API key and index

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/snippet-matcher.git
   cd snippet-matcher
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Add your API keys:
   ```env
   OPENAI_API_KEY=your_openai_api_key
   PINECONE_API_KEY=your_pinecone_api_key
   PINECONE_INDEX_NAME=your_index_name
   ```

4. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Snippet Matcher

1. **Analyze Reviews**: Paste a guest review in the input area
2. **View Analysis**: See extracted topics, sentiment, and processing time
3. **Browse Matches**: Review AI-suggested response templates with similarity scores
4. **Customize Voice**: Select from 5 brand voice options to adjust response tone
5. **Manage Templates**: Add, edit, or delete response snippets

### Ask Reviews Interface

1. **Natural Queries**: Ask questions like "What do guests say about breakfast quality?"
2. **Filter Hotels**: Use the hotel selector to focus on specific properties
3. **Follow-up Questions**: Click suggested follow-ups for deeper insights
4. **Review Matches**: See relevant reviews highlighted on the right panel

## Key Components

### API Endpoints

- `/api/analyze-review` - Extracts topics and generates embeddings
- `/api/snippets` - Handles snippet CRUD and similarity matching
- `/api/ask-reviews` - Processes natural language queries

### Core Features

- **Vector Embeddings**: 1536-dimensional OpenAI embeddings for semantic search
- **Topic Extraction**: AI-powered categorization of review content
- **Brand Voice System**: Customizable response tones and styles
- **Real-time Matching**: Fast similarity scoring and ranking
- **Responsive Design**: Mobile-friendly interface with adaptive layouts

## Design Philosophy

- **Minimal & Clean**: Flat design without shadows or gradients
- **Consistent Theming**: Custom oklch color space with primary/secondary variants
- **Smooth Animations**: Framer Motion for buttery interactions
- **Admin-Focused**: Built specifically for hotel operational teams
- **Performance First**: Optimized for fast analysis and smooth UX

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in this repository
- Contact the development team

---

Built with ❤️ by @glenmiracle18
