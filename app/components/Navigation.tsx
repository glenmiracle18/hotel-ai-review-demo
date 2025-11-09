'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Search } from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);

  const navigationItems = [
    {
      href: '/',
      icon: Search,
      label: 'Snippet Matcher',
      isActive: pathname === '/'
    },
    {
      href: '/ask-reviews',
      icon: MessageCircle,
      label: 'Ask Reviews',
      isActive: pathname === '/ask-reviews'
    }
  ];

  return (
    <div className="absolute top-4 sm:top-6 left-1/2 transform -translate-x-1/2 z-10">
      <motion.div
        className="flex items-center bg-card/80 border border-border rounded-full shadow-lg backdrop-blur-sm p-0.5 gap-0.5"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        layout
        transition={{ 
          duration: 0.25, 
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                className={`
                  flex items-center justify-center h-8 px-2 rounded-full cursor-pointer transition-colors duration-200
                  ${item.isActive 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                layout
                transition={{ 
                  duration: 0.25, 
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                
                <motion.span
                  className="text-xs font-medium whitespace-nowrap ml-1.5 overflow-hidden"
                  initial={false}
                  animate={{
                    width: isHovered ? 'auto' : 0,
                    opacity: isHovered ? 1 : 0
                  }}
                  transition={{ 
                    duration: 0.25,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                >
                  {item.label}
                </motion.span>
              </motion.div>
            </Link>
          );
        })}
      </motion.div>
    </div>
  );
}