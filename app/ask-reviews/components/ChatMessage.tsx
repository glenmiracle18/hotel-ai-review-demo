'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Loader2, User, Bot } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  matchedReviews?: any[];
  isLoading?: boolean;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.type === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
          <Bot className="w-4 h-4 text-primary-foreground" />
        </div>
      )}

      <div className={`max-w-[80%] ${isUser ? 'order-first' : ''}`}>
        <Card className={`
          ${isUser 
            ? 'bg-muted border-muted-foreground/20' 
            : 'bg-card border-border'
          }
        `}>
          <div className="p-4">
            {message.isLoading ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Searching reviews...</span>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {message.content}
                </p>
                
                {message.matchedReviews && message.matchedReviews.length > 0 && (
                  <div className="border-t border-border pt-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>Found {message.matchedReviews.length} relevant reviews</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </Card>
        
        <div className="mt-1 px-1">
          <span className="text-xs text-muted-foreground">
            {message.timestamp.toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </span>
        </div>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-1">
          <User className="w-4 h-4 text-secondary-foreground" />
        </div>
      )}
    </motion.div>
  );
}