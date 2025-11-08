'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MapPin, Calendar } from 'lucide-react';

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

interface MatchedReviewsProps {
  reviews: MatchedReview[];
}

const MagicWandIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="18px" height="18px" viewBox="0 0 18 18">
    <path d="M12.5717 2.92528L2.91893 12.583C2.52903 12.973 2.52863 13.6051 2.91783 13.9957L4.00304 15.0849C4.39404 15.4749 5.02703 15.4749 5.41803 15.0849L15.0701 5.42687C15.4599 5.03677 15.4604 4.40475 15.0712 4.01415L13.9874 2.92638C13.597 2.53458 12.9627 2.53408 12.5717 2.92528Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-color="color-2" fill="none"></path> 
    <path d="M10.387 5.35999L12.637 7.60999" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-color="color-2" fill="none"></path> 
    <path d="M7.24297 3.48999L6.29697 3.18006L5.98097 2.22998C5.87897 1.92008 5.37197 1.92008 5.26997 2.22998L4.95396 3.18006L4.00797 3.48999C3.85497 3.53999 3.75098 3.68998 3.75098 3.84998C3.75098 4.00998 3.85497 4.14995 4.00797 4.19995L4.95396 4.52014L5.26997 5.4701C5.32097 5.6201 5.46397 5.7201 5.62497 5.7201C5.78597 5.7201 5.92997 5.6201 5.97997 5.4701L6.29597 4.52014L7.24197 4.19995C7.39497 4.15005 7.49896 4.01008 7.49896 3.84998C7.49896 3.68988 7.39597 3.54009 7.24297 3.48999Z" fill="currentColor" data-color="color-2" data-stroke="none"></path> 
    <path d="M16.658 11.99L15.395 11.57L14.974 10.3101C14.837 9.90006 14.162 9.90006 14.025 10.3101L13.604 11.57L12.341 11.99C12.137 12.0601 11.999 12.25 11.999 12.46C11.999 12.6801 12.137 12.8699 12.341 12.9399L13.604 13.36L14.025 14.62C14.093 14.83 14.285 14.96 14.5 14.96C14.715 14.96 14.906 14.83 14.975 14.62L15.396 13.36L16.659 12.9399C16.863 12.87 17.001 12.6801 17.001 12.46C17.001 12.25 16.862 12.0601 16.658 11.99Z" fill="currentColor" data-color="color-2" data-stroke="none"></path> 
    <path d="M9.25 2.5C9.664 2.5 10 2.16 10 1.75C10 1.34 9.664 1 9.25 1C8.836 1 8.5 1.34 8.5 1.75C8.5 2.16 8.836 2.5 9.25 2.5Z" fill="currentColor" data-color="color-2" data-stroke="none"></path>
  </svg>
);

export function MatchedReviews({ reviews }: MatchedReviewsProps) {
  // Sort reviews to show latest matches first
  const sortedReviews = [...reviews].sort((a, b) => {
    // Latest reviews first
    if (a.isLatest && !b.isLatest) return -1;
    if (!a.isLatest && b.isLatest) return 1;
    
    // Within same category, sort by relevance score
    return b.relevanceScore - a.relevanceScore;
  });
  const highlightText = (text: string, highlights: string[]) => {
    if (!highlights || highlights.length === 0) return text;

    let highlightedText = text;
    highlights.forEach(highlight => {
      const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      highlightedText = highlightedText.replace(
        regex,
        '<mark class="bg-primary/20 text-primary px-0.5 rounded font-medium">$1</mark>'
      );
    });
    return highlightedText;
  };

  return (
    <div className="h-full flex flex-col bg-muted/30">
      <div className="p-6 border-b border-dashed-lg border-border">
        <div className="flex items-center gap-2">
          <MagicWandIcon />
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
              <div className="text-muted-foreground mb-3 opacity-50 w-8 h-8">
                <MagicWandIcon />
              </div>
              <p className="text-sm text-muted-foreground">
                Ask a question to see matching reviews appear here
              </p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {sortedReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`bg-card border-border ${
                    review.isLatest ? 'ring-2 ring-primary/20 bg-primary/5' : ''
                  }`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 text-muted-foreground" />
                            <span className="text-sm font-medium text-foreground">
                              {review.hotel}
                            </span>
                            {review.isLatest && (
                              <Badge variant="outline" className="text-xs text-primary border-primary/50">
                                Latest
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Star className={`w-3 h-3 ${review.rating >= 4 ? 'fill-primary text-primary' : 'fill-yellow-400 text-yellow-400'}`} />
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
                          variant={review.relevanceScore > 0.7 ? "default" : "secondary"}
                          className={`text-xs ${
                            review.relevanceScore > 0.7 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-secondary text-secondary-foreground"
                          }`}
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