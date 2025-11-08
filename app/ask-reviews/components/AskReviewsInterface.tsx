'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Database, Loader2 } from 'lucide-react';
import { ChatMessage } from './ChatMessage';
import { MatchedReviews } from './MatchedReviews';
import { HotelSelector } from './HotelSelector';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  matchedReviews?: MatchedReview[];
  isLoading?: boolean;
}

interface MatchedReview {
  id: string;
  content: string;
  hotel: string;
  rating: number;
  date: string;
  relevanceScore: number;
  highlightedSentences: string[];
}

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="18px" height="18px" viewBox="0 0 18 18">
    <path d="M7.10864 10.8914L10.168 16.1366C10.738 17.1166 12.1609 16.9199 12.5045 15.8905L16.6611 2.95948C16.8168 2.47494 16.6644 1.98204 16.3454 1.65457L7.10864 10.8914Z" fill="currentColor"></path> 
    <path d="M16.3454 1.65457C16.0266 1.32724 15.5414 1.16522 15.0309 1.34208L2.1175 5.493C1.05388 5.83444 0.904026 7.27119 1.86313 7.83186L7.10863 10.8914L16.3454 1.65457Z" fill="currentColor" fill-opacity="0.4" data-color="color-2"></path>
  </svg>
);

export function AskReviewsInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHotels, setSelectedHotels] = useState<string[]>(['all']);
  const [reviewsAnalyzed, setReviewsAnalyzed] = useState(2847);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = useCallback(async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    const loadingMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: '',
      timestamp: new Date(),
      isLoading: true,
    };

    setMessages(prev => [...prev, userMessage, loadingMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // TODO: Implement API call to search reviews and generate response
      const response = await fetch('/api/ask-reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userMessage.content,
          selectedHotels,
          conversationHistory: messages.slice(-10), // Last 10 messages for context
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      const aiMessage: Message = {
        id: loadingMessage.id,
        type: 'ai',
        content: data.response,
        timestamp: new Date(),
        matchedReviews: data.matchedReviews,
      };

      setMessages(prev => prev.slice(0, -1).concat(aiMessage));
      
    } catch (error) {
      console.error('Error:', error);
      
      const errorMessage: Message = {
        id: loadingMessage.id,
        type: 'ai',
        content: 'Sorry, I encountered an error while searching the reviews. Please try again.',
        timestamp: new Date(),
      };

      setMessages(prev => prev.slice(0, -1).concat(errorMessage));
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, isLoading, selectedHotels, messages]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const currentMatchedReviews = messages
    .slice()
    .reverse()
    .find(msg => msg.type === 'ai' && msg.matchedReviews)?.matchedReviews || [];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Ask Reviews Anything</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Query hotel reviews using natural language
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Database className="w-4 h-4" />
                <span>Reviews analyzed: {reviewsAnalyzed.toLocaleString()}</span>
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
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        {/* Chat Interface - Left Side */}
        <div className="flex-1 flex flex-col border-r border-border">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <MessageCircle className="w-12 h-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Start a conversation
                </h3>
                <p className="text-muted-foreground max-w-md">
                  Ask any question about hotel reviews. For example: "What do guests say about the breakfast?" 
                  or "Which hotels have the best customer service?"
                </p>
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

          {/* Input Area */}
          <div className="border-t border-border p-6">
            <div className="relative">
              <Textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about the hotel reviews..."
                className="min-h-[60px] max-h-[120px] resize-none pr-12 bg-background"
                disabled={isLoading}
              />
              <Button
                onClick={handleSubmit}
                disabled={!inputValue.trim() || isLoading}
                size="icon"
                className="absolute bottom-2 right-2 h-8 w-8"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <SendIcon />
                )}
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
              <span>Press Enter to send, Shift+Enter for new line</span>
              <span>{inputValue.length}/1000</span>
            </div>
          </div>
        </div>

        {/* Matched Reviews - Right Side */}
        <div className="w-96">
          <MatchedReviews reviews={currentMatchedReviews} />
        </div>
      </div>
    </div>
  );
}