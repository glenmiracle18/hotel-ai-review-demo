'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Calendar, Target } from 'lucide-react';

interface MatchedReview {
  id: string;
  content: string;
  hotel: string;
  rating: number;
  date: string;
  relevanceScore: number;
  highlightedSentences: string[];
}

interface MatchedReviewsProps {
  reviews: MatchedReview[];
}

export function MatchedReviews({ reviews }: MatchedReviewsProps) {
  const highlightText = (text: string, highlights: string[]) => {
    if (!highlights || highlights.length === 0) return text;

    let highlightedText = text;
    highlights.forEach(highlight => {
      const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      highlightedText = highlightedText.replace(
        regex,
        '<mark class="bg-accent text-accent-foreground px-0.5 rounded">$1</mark>'
      );
    });
    return highlightedText;
  };

  return (
    <div className="h-full flex flex-col border-l border-border bg-muted/30">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-foreground" />
          <h3 className="font-medium text-foreground">Matched Reviews</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          {reviews.length === 0 
            ? 'No reviews matched yet' 
            : `${reviews.length} reviews found`
          }
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <AnimatePresence>
          {reviews.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <Target className="w-8 h-8 text-muted-foreground mb-3 opacity-50" />
              <p className="text-sm text-muted-foreground">
                Ask a question to see matching reviews appear here
              </p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-card border-border">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 text-muted-foreground" />
                            <span className="text-sm font-medium text-foreground">
                              {review.hotel}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-muted-foreground">
                                {review.rating}/5
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">
                                {new Date(review.date).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Badge 
                          variant="secondary" 
                          className="text-xs"
                        >
                          {Math.round(review.relevanceScore * 100)}% match
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div 
                        className="text-sm leading-relaxed text-foreground"
                        dangerouslySetInnerHTML={{
                          __html: highlightText(review.content, review.highlightedSentences)
                        }}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}