'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import { SnippetMatch, BrandVoice } from '@/lib/types';

interface SnippetCardProps {
  match: SnippetMatch;
  index: number;
  brandVoice: BrandVoice;
}

export function SnippetCard({ match, index, brandVoice }: SnippetCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [adjustedResponse, setAdjustedResponse] = useState<string | null>(null);
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [hasAdjusted, setHasAdjusted] = useState(false);
  
  const { snippet, similarity_score, matched_keywords, relevance } = match;
  
  const relevanceColor = {
    high: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-gray-100 text-gray-800 border-gray-200'
  };

  const currentResponse = adjustedResponse || snippet.response;
  const previewText = currentResponse.length > 120 
    ? currentResponse.substring(0, 120) + '...'
    : currentResponse;

  const adjustToVoice = async () => {
    if (brandVoice.id === 'default' || hasAdjusted) return;
    
    setIsAdjusting(true);
    try {
      const response = await fetch('/api/adjust-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalResponse: snippet.response,
          brandVoice,
          topic: snippet.topic
        })
      });

      if (!response.ok) throw new Error('Failed to adjust voice');
      
      const { adjustedResponse: newResponse, adjustmentMade } = await response.json();
      
      if (adjustmentMade) {
        setAdjustedResponse(newResponse);
        setHasAdjusted(true);
      }
    } catch (error) {
      console.error('Error adjusting voice:', error);
    } finally {
      setIsAdjusting(false);
    }
  };

  // Auto-adjust when brand voice changes (if not default)
  const shouldShowAdjustButton = brandVoice.id !== 'default' && !hasAdjusted && !isAdjusting;
  const isVoiceAdjusted = hasAdjusted && adjustedResponse;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        delay: index * 0.1,
        duration: 0.3,
        ease: 'easeOut'
      }}
    >
      <Card className="border border-neutral-200 hover:border-neutral-300 transition-colors">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-medium text-neutral-900 mb-2">
                {snippet.topic}
              </h3>
              <div className="flex items-center gap-2 mb-2">
                <Badge 
                  variant="outline" 
                  className={`text-xs font-mono ${relevanceColor[relevance]}`}
                >
                  {relevance}
                </Badge>
                <span className="text-xs font-mono text-neutral-600">
                  {similarity_score} match
                </span>
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="text-sm text-neutral-700 leading-relaxed mb-3">
            {isExpanded ? currentResponse : previewText}
          </div>
          
          {/* Voice Adjustment Button */}
          {shouldShowAdjustButton && (
            <Button
              variant="outline"
              size="sm"
              onClick={adjustToVoice}
              className="h-7 px-2 text-xs text-emerald-600 border-emerald-200 hover:bg-emerald-50 mb-3"
            >
              Adjust to {brandVoice.name} voice
            </Button>
          )}

          {/* Adjusting State */}
          {isAdjusting && (
            <div className="flex items-center gap-2 text-xs text-neutral-600 mb-3">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>Adjusting to {brandVoice.name} voice...</span>
            </div>
          )}

          {/* Voice Adjusted Indicator */}
          {isVoiceAdjusted && (
            <div className="text-xs text-emerald-600 mb-3 bg-emerald-50 rounded-md px-2 py-1 border border-emerald-200">
              ✓ Adjusted to {brandVoice.name} voice
            </div>
          )}
          
          {currentResponse.length > 120 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="h-8 px-2 text-xs text-neutral-600 hover:text-neutral-900"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-3 h-3 mr-1" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="w-3 h-3 mr-1" />
                  Show more
                </>
              )}
            </Button>
          )}
          
          {matched_keywords.length > 0 && (
            <div className="mt-3 pt-3 border-t border-neutral-100">
              <p className="text-xs text-neutral-500 mb-2">Matched keywords:</p>
              <div className="flex flex-wrap gap-1">
                {matched_keywords.map((keyword, idx) => (
                  <Badge 
                    key={idx}
                    variant="outline"
                    className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                  >
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          <div className="mt-3 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
            <span className="capitalize">{snippet.category}</span>
            <span>Used {snippet.usage_count} times</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}