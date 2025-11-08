'use client';

import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

interface TopicBadgeProps {
  topic: string;
  index: number;
}

export function TopicBadge({ topic, index }: TopicBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        delay: index * 0.05,
        duration: 0.2,
        ease: 'easeOut'
      }}
    >
      <Badge 
        variant="secondary" 
        className="text-xs font-mono bg-secondary text-secondary-foreground border-secondary/20 hover:bg-secondary/80 transition-colors"
      >
        {topic}
      </Badge>
    </motion.div>
  );
}