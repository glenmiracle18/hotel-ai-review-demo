import { NextRequest, NextResponse } from "next/server";
import { getIndex } from "@/lib/pinecone";
import { SnippetMatch, AnalysisResult, HotelSnippet } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const { embedding, analyzed_review } = await request.json();

    if (!embedding || !Array.isArray(embedding)) {
      return NextResponse.json(
        { error: "Valid embedding is required" },
        { status: 400 },
      );
    }

    if (!analyzed_review) {
      return NextResponse.json(
        { error: "Analyzed review is required" },
        { status: 400 },
      );
    }

    const startTime = Date.now();

    try {
      // Try to query Pinecone first
      const index = getIndex();

      const queryResponse = await index.query({
        vector: embedding,
        topK: 10,
        includeMetadata: true,
        includeValues: false,
      });

      let matchedSnippets: SnippetMatch[] = [];

      if (queryResponse.matches && queryResponse.matches.length > 0) {
        // Use Pinecone results with metadata
        matchedSnippets = queryResponse.matches
          .filter((match) => match.score && match.score > 0.7) // Filter by similarity threshold of 0.7
          .map((match) => {
            if (!match.metadata) return null;

            // Create snippet from Pinecone metadata
            const snippet: HotelSnippet = {
              id: match.id!,
              topic: match.metadata.topic as string,
              response: match.metadata.response as string,
              category: match.metadata.category as string,
              usage_count: match.metadata.usage_count as number,
              keywords: (match.metadata.keywords as string[]) || [],
            };

            const matchedKeywords =
              analyzed_review.keywords?.filter((keyword) =>
                snippet.keywords?.some(
                  (snippetKeyword) =>
                    snippetKeyword
                      .toLowerCase()
                      .includes(keyword.toLowerCase()) ||
                    keyword
                      .toLowerCase()
                      .includes(snippetKeyword.toLowerCase()),
                ),
              ) || [];

            let relevance: "high" | "medium" | "low" = "low";
            if (match.score! > 0.9) relevance = "high";
            else if (match.score! > 0.8) relevance = "medium";

            return {
              snippet,
              similarity_score: Math.round(match.score! * 100) / 100,
              matched_keywords: matchedKeywords,
              relevance,
            };
          })
          .filter(Boolean) as SnippetMatch[];
      } else {
        throw new Error("No Pinecone results");
      }

      // If no matches from Pinecone, return empty results
      if (matchedSnippets.length === 0) {
        matchedSnippets = [];
      }

      const processingTime = Date.now() - startTime;

      const result: AnalysisResult = {
        analyzed_review,
        matched_snippets: matchedSnippets,
        processing_time: processingTime,
      };

      return NextResponse.json(result);
    } catch (pineconeError) {
      console.error("Pinecone error:", pineconeError);
      return NextResponse.json(
        { error: "Failed to query vector database" },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Error matching snippets:", error);
    return NextResponse.json(
      { error: "Failed to match snippets" },
      { status: 500 },
    );
  }
}
