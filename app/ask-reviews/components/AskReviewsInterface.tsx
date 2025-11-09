"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Database, Loader2 } from "lucide-react";
import { ChatMessage } from "./ChatMessage";
import { MatchedReviews } from "./MatchedReviews";
import { HotelSelector } from "./HotelSelector";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
  matchedReviews?: MatchedReview[];
  isLoading?: boolean;
  followUpQuestions?: string[];
}

interface MatchedReview {
  id: string;
  content: string;
  hotel: string;
  rating: number;
  date: string;
  relevanceScore: number;
  highlightedSentences: string[];
  isLatest?: boolean;
}

const SendIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    width="18px"
    height="18px"
    viewBox="0 0 18 18"
  >
    <path
      d="M7.10864 10.8914L10.168 16.1366C10.738 17.1166 12.1609 16.9199 12.5045 15.8905L16.6611 2.95948C16.8168 2.47494 16.6644 1.98204 16.3454 1.65457L7.10864 10.8914Z"
      fill="currentColor"
    ></path>
    <path
      d="M16.3454 1.65457C16.0266 1.32724 15.5414 1.16522 15.0309 1.34208L2.1175 5.493C1.05388 5.83444 0.904026 7.27119 1.86313 7.83186L7.10863 10.8914L16.3454 1.65457Z"
      fill="currentColor"
      fill-opacity="0.4"
      data-color="color-2"
    ></path>
  </svg>
);

export function AskReviewsInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHotels, setSelectedHotels] = useState<string[]>(["all"]);
  const [reviewsAnalyzed, setReviewsAnalyzed] = useState(2847);
  const [showMobileReviews, setShowMobileReviews] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateFollowUpQuestions = (
    aiResponse: string,
    userQuestion: string,
  ): string[] => {
    // Hotel admin-focused follow-up generation
    const followUps: string[] = [];

    if (aiResponse.toLowerCase().includes("breakfast")) {
      followUps.push("What specific breakfast improvements do guests suggest?");
      followUps.push("How does our breakfast compare to competitors?");
    }
    if (
      aiResponse.toLowerCase().includes("spa") ||
      aiResponse.toLowerCase().includes("wellness")
    ) {
      followUps.push("What spa service complaints need immediate attention?");
      followUps.push("Which wellness amenities are guests requesting?");
    }
    if (
      aiResponse.toLowerCase().includes("wifi") ||
      aiResponse.toLowerCase().includes("internet")
    ) {
      followUps.push("What are the most common WiFi issues reported?");
      followUps.push("Which areas have poor connectivity according to guests?");
    }
    if (
      aiResponse.toLowerCase().includes("customer service") ||
      aiResponse.toLowerCase().includes("staff")
    ) {
      followUps.push("Which staff departments receive the most complaints?");
      followUps.push("What training opportunities do these reviews suggest?");
    }
    if (
      aiResponse.toLowerCase().includes("pool") ||
      aiResponse.toLowerCase().includes("recreation")
    ) {
      followUps.push("What pool safety or maintenance issues are mentioned?");
      followUps.push("What recreational activities do guests want added?");
    }
    if (
      aiResponse.toLowerCase().includes("clean") ||
      aiResponse.toLowerCase().includes("maintenance")
    ) {
      followUps.push("Which areas have recurring cleanliness issues?");
      followUps.push("What maintenance problems need priority attention?");
    }
    if (
      aiResponse.toLowerCase().includes("room") ||
      aiResponse.toLowerCase().includes("accommodation")
    ) {
      followUps.push("What room amenities are guests asking for?");
      followUps.push("Which room types get the most complaints?");
    }
    if (
      aiResponse.toLowerCase().includes("location") ||
      aiResponse.toLowerCase().includes("transport")
    ) {
      followUps.push("What transportation services do guests need?");
      followUps.push("How can we better highlight our location advantages?");
    }

    // Admin-focused generic follow-ups if no specific ones match
    if (followUps.length === 0) {
      followUps.push("What are our biggest operational improvement opportunities?");
      followUps.push("Which guest complaints appear most frequently?");
      followUps.push("What positive trends can we leverage in marketing?");
    }

    // Add competitive analysis question if multiple hotels mentioned
    if (aiResponse.match(/hotel/gi)?.length > 1) {
      followUps.push("How do we stack up against these competitors?");
    }

    return followUps.slice(0, 3); // Max 3 follow-ups
  };

  const handleSubmit = useCallback(async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    const loadingMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "ai",
      content: "",
      timestamp: new Date(),
      isLoading: true,
    };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // TODO: Implement API call to search reviews and generate response
      const response = await fetch("/api/ask-reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: userMessage.content,
          selectedHotels,
          conversationHistory: messages.slice(-10), // Last 10 messages for context
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const followUpQuestions = generateFollowUpQuestions(
        data.response,
        userMessage.content,
      );

      const aiMessage: Message = {
        id: loadingMessage.id,
        type: "ai",
        content: data.response,
        timestamp: new Date(),
        matchedReviews: data.matchedReviews,
        followUpQuestions,
      };

      setMessages((prev) => prev.slice(0, -1).concat(aiMessage));
    } catch (error) {
      console.error("Error:", error);

      const errorMessage: Message = {
        id: loadingMessage.id,
        type: "ai",
        content:
          "Sorry, I encountered an error while searching the reviews. Please try again.",
        timestamp: new Date(),
      };

      setMessages((prev) => prev.slice(0, -1).concat(errorMessage));
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, isLoading, selectedHotels, messages]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Get the latest matched reviews and all previous ones
  const getDisplayReviews = () => {
    const latestAIMessage = messages
      .slice()
      .reverse()
      .find((msg) => msg.type === "ai" && msg.matchedReviews);

    const latestReviews = latestAIMessage?.matchedReviews || [];

    // Get all previous matched reviews from other AI messages
    const previousReviews = messages
      .filter(
        (msg) =>
          msg.type === "ai" &&
          msg.matchedReviews &&
          msg.id !== latestAIMessage?.id,
      )
      .flatMap((msg) => msg.matchedReviews || []);

    // Remove duplicates by review ID and prioritize latest
    const allReviewsMap = new Map();

    // First, add latest reviews (these get priority)
    latestReviews.forEach((review) => {
      allReviewsMap.set(review.id, { ...review, isLatest: true });
    });

    // Then add previous reviews (only if not already present)
    previousReviews.forEach((review) => {
      if (!allReviewsMap.has(review.id)) {
        allReviewsMap.set(review.id, { ...review, isLatest: false });
      }
    });

    return Array.from(allReviewsMap.values());
  };

  // Get latest follow-up questions from the most recent AI message
  const getLatestFollowUpQuestions = () => {
    const latestAIMessage = messages
      .slice()
      .reverse()
      .find(
        (msg) =>
          msg.type === "ai" &&
          msg.followUpQuestions &&
          msg.followUpQuestions.length > 0,
      );

    return latestAIMessage?.followUpQuestions || [];
  };

  const currentMatchedReviews = getDisplayReviews();
  const currentFollowUpQuestions = getLatestFollowUpQuestions();

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Header */}
      <div className="border-b border-dashed-lg border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-foreground">
                Ask Reviews Anything
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Query hotel reviews using natural language
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <Database className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>
                  Reviews analyzed: {reviewsAnalyzed.toLocaleString()}
                </span>
              </div>
              <HotelSelector
                selectedHotels={selectedHotels}
                onSelectionChange={setSelectedHotels}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 max-w-7xl mx-auto w-full overflow-hidden">
        {/* Chat Interface - Left Side */}
        <div className="w-full lg:w-[calc(100%-384px)] flex flex-col lg:border-r border-dashed-lg border-border h-full">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-12 h-12 text-muted-foreground mb-4 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="48px" height="48px" viewBox="0 0 18 18">
                    <path d="M12.4991 7.74841C14.7077 7.74841 16.4995 9.53761 16.4995 11.7463C16.4995 12.4742 16.3022 13.1541 15.9627 13.7425C15.7254 14.1869 15.992 15.2383 16.4995 15.7467C15.8098 15.784 14.9015 15.472 14.4953 15.2099C14.226 15.3654 13.7976 15.5716 13.2377 15.6783C12.9986 15.7236 12.7515 15.7476 12.4991 15.7476C10.2896 15.7476 8.49951 13.9567 8.49951 11.748C8.49951 9.53929 10.2904 7.74841 12.4991 7.74841Z" fill="currentColor" fill-opacity="0.3" data-color="color-2" data-stroke="none"></path> 
                    <path d="M12.3181 4.75089C11.2329 3.24959 9.47131 2.26971 7.47751 2.26971C4.17641 2.26971 1.50012 4.94601 1.50012 8.24811C1.50012 9.33511 1.79482 10.3522 2.30292 11.2306C2.65692 11.8956 2.25982 13.4668 1.50012 14.2255C2.53062 14.281 3.88931 13.816 4.49501 13.4227C4.81311 13.6063 5.27912 13.8376 5.87282 14.0045" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"></path> 
                    <path d="M12.4999 7.7467C14.7085 7.7467 16.4995 9.53761 16.4995 11.7463C16.4995 12.4742 16.3022 13.1541 15.9627 13.7425C15.7254 14.1869 15.992 15.2383 16.4995 15.7467C15.8098 15.784 14.9015 15.472 14.4953 15.2099C14.226 15.3654 13.7976 15.5716 13.2377 15.6783C12.9986 15.7236 12.7515 15.7476 12.4991 15.7476C10.2896 15.7476 8.49951 13.9567 8.49951 11.748C8.49951 9.53929 10.2912 7.7467 12.4999 7.7467Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-foreground mb-6">
                  Start a conversation
                </h3>

                {/* Suggestions */}
                <div className="max-w-2xl">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                    {[
                      "Best spa services?",
                      "Breakfast quality?",
                      "Pet-friendly hotels?",
                      "WiFi reliability?",
                      "Maintenance issues?",
                      "Customer service?",
                    ].map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => setInputValue(suggestion)}
                        className="px-2 sm:px-3 py-1 sm:py-1.5 text-xs bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground rounded-full transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <ChatMessage key={message.id} message={message} />
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input Area - Left Side Only */}
          <div className="border-t border-dashed-lg border-border">
            <div className="p-4 sm:p-6">
              {/* Follow-up Questions */}
              {currentFollowUpQuestions.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-muted-foreground">
                      Follow-up questions:
                    </span>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide max-w-full">
                    {currentFollowUpQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInputValue(question)}
                        className="flex-shrink-0 px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 hover:border-primary/30 rounded-full transition-colors whitespace-nowrap min-w-0"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="relative">
                <Textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask anything about the hotel reviews..."
                  className="min-h-[60px] sm:min-h-[80px] max-h-[150px] sm:max-h-[200px] resize-none pr-12 border-border w-full text-sm sm:text-base"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSubmit}
                  disabled={!inputValue.trim() || isLoading}
                  size="icon"
                  className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 h-8 w-8 sm:h-9 sm:w-9 bg-primary hover:bg-primary/90 shadow-sm"
                >
                  {isLoading ? (
                    <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                  ) : (
                    <SendIcon />
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                <span className="hidden sm:inline">Press Enter to send, Shift+Enter for new line</span>
                <span className="sm:hidden">Tap to send</span>
                <span>{inputValue.length}/1000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Matched Reviews - Right Side - Hidden on mobile */}
        <div className="hidden lg:block w-96 h-full">
          <MatchedReviews reviews={currentMatchedReviews} />
        </div>
      </div>

      {/* Mobile Reviews Tab */}
      {currentMatchedReviews.length > 0 && (
        <div className="lg:hidden fixed bottom-20 right-4 z-50">
          <button
            onClick={() => setShowMobileReviews(!showMobileReviews)}
            className="bg-primary text-primary-foreground px-3 py-2 rounded-full shadow-lg text-sm font-medium"
          >
            Reviews ({currentMatchedReviews.length})
          </button>
        </div>
      )}

      {/* Mobile Reviews Modal */}
      {showMobileReviews && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-50" onClick={() => setShowMobileReviews(false)}>
          <div 
            className="fixed bottom-0 left-0 right-0 bg-background rounded-t-lg max-h-[70vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-medium">Matched Reviews</h3>
              <button 
                onClick={() => setShowMobileReviews(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto max-h-[calc(70vh-60px)]">
              <MatchedReviews reviews={currentMatchedReviews} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
