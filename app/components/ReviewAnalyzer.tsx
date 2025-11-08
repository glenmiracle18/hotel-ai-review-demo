"use client";

import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, AlertCircle, Clock } from "lucide-react";
import { TopicBadge } from "./TopicBadge";
import { SnippetCard } from "./SnippetCard";
import { BrandVoiceSelector } from "./BrandVoiceSelector";
import { SnippetManagement } from "./SnippetManagement";
import {
  LoadingState,
  ErrorState,
  AnalysisResult,
  BrandVoice,
} from "@/lib/types";
import { defaultBrandVoice } from "@/lib/brandVoices";

const MAX_REVIEW_LENGTH = 2000;

const SAMPLE_REVIEWS = [
  "The room was extremely small and the air conditioning wasn't working. We couldn't sleep because of the street noise all night. The WiFi was also very slow and kept disconnecting.",
  "Construction noise started at 7 AM every morning during our stay. The front desk staff were rude when we complained. The pool was closed for maintenance without any prior notice.",
  "Our room wasn't ready when we arrived at check-in time. We had to wait 2 hours in the lobby. The bathroom was dirty and missing basic toiletries. Very disappointing experience.",
  "The bed was incredibly uncomfortable and the pillows were flat. The room was poorly lit and felt cramped. The minibar prices were outrageous - $8 for a small bottle of water.",
  "No parking spaces available when we arrived. Had to park 3 blocks away and pay extra. The elevator was broken so we had to carry our luggage up 4 flights of stairs.",
];

const SendIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    width="16px"
    height="16px"
    viewBox="0 0 18 18"
  >
    <path
      d="M7.10864 10.8914L10.168 16.1366C10.738 17.1166 12.1609 16.9199 12.5045 15.8905L16.6611 2.95948C16.8168 2.47494 16.6644 1.98204 16.3454 1.65457L7.10864 10.8914Z"
      fill="white"
    ></path>
    <path
      d="M16.3454 1.65457C16.0266 1.32724 15.5414 1.16522 15.0309 1.34208L2.1175 5.493C1.05388 5.83444 0.904026 7.27119 1.86313 7.83186L7.10863 10.8914L16.3454 1.65457Z"
      fill="white"
      fillOpacity="0.7"
    ></path>
  </svg>
);

export function ReviewAnalyzer() {
  const [reviewText, setReviewText] = useState("");
  const [loadingState, setLoadingState] = useState<LoadingState>("idle");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<ErrorState | null>(null);
  const [brandVoice, setBrandVoice] = useState<BrandVoice>(defaultBrandVoice);

  const handleAnalyze = useCallback(async () => {
    if (!reviewText.trim() || reviewText.length < 10) {
      setError({
        message: "Please enter at least 10 characters",
        type: "validation",
      });
      return;
    }

    setLoadingState("analyzing");
    setError(null);
    setResult(null);

    try {
      // Step 1: Analyze review
      const analyzeResponse = await fetch("/api/analyze-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewText }),
      });

      if (!analyzeResponse.ok) {
        const errorData = await analyzeResponse.json();
        throw new Error(errorData.error || "Failed to analyze review");
      }

      const {
        analyzed_review,
        embedding,
        processing_time: analyzeTime,
      } = await analyzeResponse.json();

      setLoadingState("matching");

      // Step 2: Match snippets
      const matchResponse = await fetch("/api/snippets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ embedding, analyzed_review }),
      });

      if (!matchResponse.ok) {
        const errorData = await matchResponse.json();
        throw new Error(errorData.error || "Failed to match snippets");
      }

      const matchResult: AnalysisResult = await matchResponse.json();

      setResult(matchResult);
      setLoadingState("complete");
    } catch (err) {
      console.error("Analysis error:", err);
      setError({
        message:
          err instanceof Error ? err.message : "An unexpected error occurred",
        type: "api",
      });
      setLoadingState("error");
    }
  }, [reviewText]);

  // Keyboard shortcut handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        if (loadingState === "idle" && reviewText.trim()) {
          handleAnalyze();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleAnalyze, loadingState, reviewText]);

  const isAnalyzing =
    loadingState === "analyzing" || loadingState === "matching";
  const characterCount = reviewText.length;
  const isOverLimit = characterCount > MAX_REVIEW_LENGTH;

  return (
    <div className="flex flex-col min-h-screen bg-background pt-2">
      {/* Header */}
      <div className="border-b border-dashed-lg border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                Hotel Review Smart Snippet Matcher
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Analyze guest reviews and find matching response templates using
                AI
              </p>
            </div>
            <div></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div
        className="flex-1 max-w-7xl mx-auto w-full px-6 pb-6"
        style={{ paddingBottom: "400px" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full pt-2">
          {/* Analysis Section - Smaller Column */}
          <div className="lg:col-span-1">
            <Card className="border border-border bg-card h-fit">
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-card-foreground">
                  Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <AnimatePresence mode="wait">
                  {loadingState === "idle" && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-3 text-neutral-400"
                    >
                      <Search className="w-4 h-4 mx-auto mb-1 opacity-50" />
                      <p className="text-xs">Enter a review to see analysis</p>
                    </motion.div>
                  )}

                  {isAnalyzing && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-3"
                    >
                      <Loader2 className="w-4 h-4 mx-auto mb-1 animate-spin text-neutral-400" />
                      <p className="text-xs text-neutral-600">
                        {loadingState === "analyzing"
                          ? "Extracting topics..."
                          : "Finding matches..."}
                      </p>
                    </motion.div>
                  )}

                  {result && (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div>
                        <h4 className="text-sm font-medium text-neutral-900 mb-2">
                          Extracted Topics
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {result.analyzed_review.topics.map((topic, index) => (
                            <TopicBadge
                              key={topic}
                              topic={topic}
                              index={index}
                            />
                          ))}
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-3 text-xs">
                        <div>
                          <span className="text-neutral-500 block mb-1">
                            Sentiment
                          </span>
                          <p className="font-mono capitalize text-neutral-900">
                            {result.analyzed_review.sentiment}
                          </p>
                        </div>
                        <div>
                          <span className="text-neutral-500 block mb-1">
                            Processing Time
                          </span>
                          <p className="font-mono text-neutral-900">
                            {result.processing_time}ms
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>

          {/* Results Section - Larger Column */}
          <div className="lg:col-span-2">
            <Card className="border border-border bg-card h-full">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2 text-card-foreground">
                    Matched Snippets
                    {result && (
                      <span className="text-xs font-mono text-muted-foreground">
                        ({result.matched_snippets.length})
                      </span>
                    )}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <BrandVoiceSelector
                      selectedVoice={brandVoice}
                      onVoiceChange={setBrandVoice}
                    />
                    <SnippetManagement />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 h-full overflow-auto">
                <AnimatePresence mode="wait">
                  {loadingState === "idle" && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-3 text-neutral-400"
                    >
                      <Clock className="w-4 h-4 mx-auto mb-1 opacity-50" />
                      <p className="text-xs">Snippets will appear here</p>
                    </motion.div>
                  )}

                  {isAnalyzing && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-3"
                    >
                      <Loader2 className="w-4 h-4 mx-auto mb-1 animate-spin text-neutral-400" />
                      <p className="text-xs text-neutral-600">
                        Loading snippets...
                      </p>
                    </motion.div>
                  )}

                  {result && (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      {result.matched_snippets.length === 0 ? (
                        <div className="text-center py-3 text-neutral-400">
                          <AlertCircle className="w-4 h-4 mx-auto mb-1 opacity-50" />
                          <p className="text-xs">No matching snippets found</p>
                        </div>
                      ) : (
                        result.matched_snippets.map((match, index) => (
                          <SnippetCard
                            key={match.snippet.id}
                            match={match}
                            index={index}
                            brandVoice={brandVoice}
                          />
                        ))
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Input Overlay */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="max-w-4xl mx-auto p-6">
          <div className="space-y-4">
            {/* Sample Review Suggestions */}
            {loadingState === "idle" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <p className="text-sm text-foreground text-center mb-4">
                  Try one of these sample reviews:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SAMPLE_REVIEWS.map((review, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => {
                        setReviewText(review);
                        setError(null); // Clear any existing errors
                      }}
                      className={`p-3 text-xs text-left border rounded-lg transition-colors leading-relaxed ${
                        reviewText === review
                          ? "bg-accent/50 border-accent-foreground/20 hover:bg-accent/60 text-accent-foreground"
                          : "bg-card border-border hover:border-border/60 hover:bg-muted/50 text-card-foreground"
                      }`}
                    >
                      {review.slice(0, 120)}...
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-50 border border-red-200 rounded-md flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-red-700">{error.message}</span>
              </motion.div>
            )}

            <div className="relative">
              <Textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Paste a hotel guest review here..."
                className="min-h-[120px] resize-none pr-16 pb-8 text-base border-input bg-background text-foreground focus:border-primary focus:ring-primary"
                disabled={isAnalyzing}
              />

              {/* Internal Text Overlays */}
              <div className="absolute bottom-2 left-3 right-16 flex justify-between items-center text-xs pointer-events-none">
                <span
                  className={`font-mono ${isOverLimit ? "text-red-600" : "text-neutral-400"}`}
                >
                  {characterCount}/{MAX_REVIEW_LENGTH}
                </span>
                <span className="text-neutral-400">⌘+Enter to analyze</span>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={!reviewText.trim() || isAnalyzing || isOverLimit}
                className="absolute bottom-3 right-3 h-9 w-9 p-0 bg-primary hover:bg-primary/90 border-0 shadow-sm"
                size="icon"
              >
                {isAnalyzing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <SendIcon />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
