"use client";

import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, AlertCircle, Clock, Settings, X, Plus, Edit2, Trash2, Save, Check } from "lucide-react";
import { TopicBadge } from "./TopicBadge";
import { SnippetCard } from "./SnippetCard";
import { BrandVoiceSelector } from "./BrandVoiceSelector";
import { SnippetManagement } from "./SnippetManagement";
import {
  LoadingState,
  ErrorState,
  AnalysisResult,
  BrandVoice,
  HotelSnippet,
} from "@/lib/types";
import { defaultBrandVoice, brandVoices } from "@/lib/brandVoices";

const MAX_REVIEW_LENGTH = 2000;

const SAMPLE_REVIEWS = [
  "The room was extremely small and the air conditioning wasn't working. We couldn't sleep because of the street noise all night. The WiFi was also very slow and kept disconnecting.",
  "Construction noise started at 7 AM every morning during our stay. The front desk staff were rude when we complained. The pool was closed for maintenance without any prior notice.",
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
  const [showMobileSheet, setShowMobileSheet] = useState(false);
  
  // Mobile sheet state
  const [activeTab, setActiveTab] = useState<'brand' | 'snippets'>('brand');
  const [previewVoice, setPreviewVoice] = useState<BrandVoice>(defaultBrandVoice);
  const [snippets, setSnippets] = useState<HotelSnippet[]>([]);
  const [snippetsLoading, setSnippetsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    topic: "",
    response: "",
    category: "",
    keywords: "",
  });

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

  // Mobile sheet handlers
  const loadSnippets = async () => {
    try {
      setSnippetsLoading(true);
      const response = await fetch("/api/snippets/list");
      if (response.ok) {
        const data = await response.json();
        setSnippets(data.snippets || []);
      }
    } catch (error) {
      console.error("Failed to load snippets:", error);
    } finally {
      setSnippetsLoading(false);
    }
  };

  const handleApplyVoice = () => {
    setBrandVoice(previewVoice);
  };

  const startEdit = (snippet: HotelSnippet) => {
    setEditingId(snippet.id);
    setFormData({
      topic: snippet.topic,
      response: snippet.response,
      category: snippet.category,
      keywords: snippet.keywords.join(", "),
    });
    setIsCreating(false);
  };

  const startCreate = () => {
    setIsCreating(true);
    setEditingId(null);
    setFormData({
      topic: "",
      response: "",
      category: "",
      keywords: "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsCreating(false);
    setFormData({
      topic: "",
      response: "",
      category: "",
      keywords: "",
    });
  };

  const saveSnippet = async () => {
    try {
      const snippetData = {
        topic: formData.topic.trim(),
        response: formData.response.trim(),
        category: formData.category.trim(),
        keywords: formData.keywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
      };

      const url = isCreating ? "/api/snippets/create" : `/api/snippets/update`;
      const method = "POST";
      const body = isCreating ? snippetData : { id: editingId, ...snippetData };

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        await loadSnippets();
        cancelEdit();
      }
    } catch (error) {
      console.error("Failed to save snippet:", error);
    }
  };

  // Load snippets when opening mobile sheet on snippets tab
  useEffect(() => {
    if (showMobileSheet && activeTab === 'snippets') {
      loadSnippets();
    }
  }, [showMobileSheet, activeTab]);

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-foreground">
                Hotel Review Smart Snippet Matcher
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Analyze guest reviews and find matching response templates using AI
              </p>
            </div>
            <div></div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div
        className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-6"
        style={{ paddingBottom: "400px" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-6 h-full pt-1 sm:pt-2">
          {/* Analysis Section - Smaller Column */}
          <div className="lg:col-span-1">
            <Card className="border border-border bg-card h-fit">
              <CardHeader className="pb-2 sm:pb-3">
                <CardTitle className="text-sm sm:text-base text-card-foreground">
                  Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 px-4 sm:px-6 pb-4 sm:pb-6">
                <AnimatePresence mode="wait">
                  {loadingState === "idle" && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-2 sm:py-3 text-neutral-400"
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
                      className="space-y-3 sm:space-y-4"
                    >
                      <div>
                        <h4 className="text-xs sm:text-sm font-medium text-neutral-900 mb-1 sm:mb-2">
                          Extracted Topics
                        </h4>
                        <div className="flex flex-wrap gap-1 sm:gap-1.5">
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

                      <div className="space-y-2 sm:space-y-3 text-xs">
                        <div>
                          <span className="text-neutral-500 block mb-0.5 sm:mb-1">
                            Sentiment
                          </span>
                          <p className="font-mono capitalize text-neutral-900 text-xs">
                            {result.analyzed_review.sentiment}
                          </p>
                        </div>
                        <div>
                          <span className="text-neutral-500 block mb-0.5 sm:mb-1">
                            Processing Time
                          </span>
                          <p className="font-mono text-neutral-900 text-xs">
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
              <CardHeader className="pb-3 sticky top-0 bg-card z-10 border-b border-border sm:border-b-0 sm:static">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm sm:text-base flex items-center gap-2 text-card-foreground">
                    Matched Snippets
                    {result && (
                      <span className="text-xs font-mono text-muted-foreground">
                        ({result.matched_snippets.length})
                      </span>
                    )}
                  </CardTitle>
                  <div className="hidden sm:flex items-center gap-1 sm:gap-2">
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
        <div className="max-w-4xl mx-auto p-4 sm:p-6">
          <div className="space-y-3 sm:space-y-4">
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
                <div className="grid grid-cols-1 gap-2 sm:gap-3">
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
                      className={`p-2 sm:p-3 text-xs sm:text-sm text-left border rounded-lg transition-colors leading-relaxed ${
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
                className="min-h-[100px] sm:min-h-[120px] resize-none pr-12 sm:pr-20 pb-8 text-sm sm:text-base border-input bg-background text-foreground focus:border-primary focus:ring-primary"
                disabled={isAnalyzing}
              />

              {/* Mobile Management Button */}
              <Button
                onClick={() => setShowMobileSheet(true)}
                className="absolute top-3 right-12 sm:hidden h-7 w-7 p-0 bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                size="icon"
              >
                <Settings className="w-4 h-4" />
              </Button>

              {/* Internal Text Overlays */}
              <div className="absolute bottom-2 left-3 right-12 sm:right-16 flex justify-between items-center text-xs pointer-events-none">
                <span
                  className={`font-mono ${isOverLimit ? "text-red-600" : "text-neutral-400"}`}
                >
                  {characterCount}/{MAX_REVIEW_LENGTH}
                </span>
                <span className="text-neutral-400 hidden sm:inline">⌘+Enter to analyze</span>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={!reviewText.trim() || isAnalyzing || isOverLimit}
                className="absolute bottom-3 right-3 h-8 w-8 sm:h-9 sm:w-9 p-0 bg-primary hover:bg-primary/90 border-0 shadow-sm"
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

      {/* Mobile Management Sheet */}
      <AnimatePresence>
        {showMobileSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 sm:hidden"
            onClick={() => setShowMobileSheet(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              className="fixed bottom-0 left-0 right-0 bg-card rounded-t-lg p-6 max-h-[70vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-card-foreground">
                  Settings
                </h3>
                <Button
                  onClick={() => setShowMobileSheet(false)}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Tab Navigation */}
              <div className="flex border-b border-border mb-6">
                <button
                  onClick={() => setActiveTab('brand')}
                  className={`flex-1 py-2 px-1 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'brand'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Brand Voice
                </button>
                <button
                  onClick={() => setActiveTab('snippets')}
                  className={`flex-1 py-2 px-1 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'snippets'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Manage Snippets
                </button>
              </div>

              {/* Tab Content */}
              <div className="space-y-4">
                {activeTab === 'brand' && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div>
                      <Label className="text-sm font-medium mb-2 block">
                        Select Voice
                      </Label>
                      <Select
                        value={previewVoice.id}
                        onValueChange={(value) => {
                          const voice = brandVoices.find((v) => v.id === value);
                          if (voice) setPreviewVoice(voice);
                        }}
                      >
                        <SelectTrigger className="text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {brandVoices.map((voice) => (
                            <SelectItem key={voice.id} value={voice.id}>
                              <div className="flex items-center gap-2">
                                <span>{voice.name}</span>
                                {voice.id === brandVoice.id && (
                                  <Check className="w-3 h-3 text-emerald-600" />
                                )}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Voice Preview */}
                    <motion.div
                      key={previewVoice.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-1">Description</p>
                        <p className="text-sm text-foreground">
                          {previewVoice.description}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-2">Characteristics</p>
                        <div className="flex flex-wrap gap-1">
                          {previewVoice.adjectives.map((adj, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {adj}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-1">Sample Response</p>
                        <div className="text-xs text-foreground bg-muted rounded-md p-3 border">
                          "{previewVoice.sampleResponse}"
                        </div>
                      </div>
                    </motion.div>

                    <div className="pt-4">
                      <Button
                        size="sm"
                        className="w-full text-sm"
                        onClick={handleApplyVoice}
                        disabled={previewVoice.id === brandVoice.id}
                      >
                        Apply Voice
                      </Button>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'snippets' && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground">
                        {snippets.length} snippet{snippets.length !== 1 ? "s" : ""} total
                      </p>
                      <Button
                        onClick={startCreate}
                        size="sm"
                        className="gap-2 text-xs"
                        disabled={isCreating || editingId !== null}
                      >
                        <Plus className="w-3 h-3" />
                        Add
                      </Button>
                    </div>

                    {/* Create/Edit Form */}
                    <AnimatePresence>
                      {(isCreating || editingId) && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Card className="border">
                            <CardContent className="p-4 space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                <div>
                                  <Label className="text-xs">Topic</Label>
                                  <Input
                                    value={formData.topic}
                                    onChange={(e) =>
                                      setFormData((prev) => ({
                                        ...prev,
                                        topic: e.target.value,
                                      }))
                                    }
                                    placeholder="e.g., loud street noise"
                                    className="text-xs h-8"
                                  />
                                </div>
                                <div>
                                  <Label className="text-xs">Category</Label>
                                  <Input
                                    value={formData.category}
                                    onChange={(e) =>
                                      setFormData((prev) => ({
                                        ...prev,
                                        category: e.target.value,
                                      }))
                                    }
                                    placeholder="e.g., room_issues"
                                    className="text-xs h-8"
                                  />
                                </div>
                              </div>

                              <div>
                                <Label className="text-xs">Response</Label>
                                <Textarea
                                  value={formData.response}
                                  onChange={(e) =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      response: e.target.value,
                                    }))
                                  }
                                  placeholder="Enter response template..."
                                  className="min-h-[60px] text-xs resize-none"
                                />
                              </div>

                              <div>
                                <Label className="text-xs">Keywords (comma-separated)</Label>
                                <Input
                                  value={formData.keywords}
                                  onChange={(e) =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      keywords: e.target.value,
                                    }))
                                  }
                                  placeholder="noise, street, loud, sleep"
                                  className="text-xs h-8"
                                />
                              </div>

                              <div className="flex gap-2 pt-2">
                                <Button
                                  onClick={saveSnippet}
                                  size="sm"
                                  className="gap-1 text-xs h-7"
                                  disabled={!formData.topic.trim() || !formData.response.trim() || !formData.category.trim()}
                                >
                                  <Save className="w-3 h-3" />
                                  Save
                                </Button>
                                <Button
                                  onClick={cancelEdit}
                                  variant="outline"
                                  size="sm"
                                  className="gap-1 text-xs h-7"
                                >
                                  <X className="w-3 h-3" />
                                  Cancel
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Snippets List */}
                    <div className="max-h-60 overflow-y-auto">
                      {snippetsLoading ? (
                        <div className="text-center py-4">
                          <Loader2 className="w-4 h-4 animate-spin mx-auto mb-2 text-muted-foreground" />
                          <p className="text-xs text-muted-foreground">Loading snippets...</p>
                        </div>
                      ) : snippets.length === 0 ? (
                        <div className="text-center py-4 text-xs text-muted-foreground">
                          No snippets found. Create your first snippet above.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {snippets.map((snippet) => (
                            <Card key={snippet.id} className="border">
                              <CardContent className="p-3">
                                <div className="flex justify-between items-start mb-2">
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-xs text-foreground truncate">
                                      {snippet.topic}
                                    </h4>
                                    <div className="flex items-center gap-2 mt-1">
                                      <Badge variant="outline" className="text-xs h-5">
                                        {snippet.category}
                                      </Badge>
                                      <span className="text-xs text-muted-foreground">
                                        Used {snippet.usage_count} times
                                      </span>
                                    </div>
                                  </div>
                                  <div className="flex gap-1 ml-2">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => startEdit(snippet)}
                                      disabled={isCreating || editingId !== null}
                                      className="h-6 w-6 p-0"
                                    >
                                      <Edit2 className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>

                                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                                  {snippet.response.length > 80
                                    ? `${snippet.response.substring(0, 80)}...`
                                    : snippet.response}
                                </p>

                                {snippet.keywords.length > 0 && (
                                  <div className="flex flex-wrap gap-1">
                                    {snippet.keywords.slice(0, 3).map((keyword, idx) => (
                                      <Badge
                                        key={idx}
                                        variant="secondary"
                                        className="text-xs h-4"
                                      >
                                        {keyword}
                                      </Badge>
                                    ))}
                                    {snippet.keywords.length > 3 && (
                                      <span className="text-xs text-muted-foreground">
                                        +{snippet.keywords.length - 3} more
                                      </span>
                                    )}
                                  </div>
                                )}
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
