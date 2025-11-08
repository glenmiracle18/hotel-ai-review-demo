'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageCircle, Search } from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();

  return (
    <div className="absolute top-4 left-4 z-10 flex gap-2">
      <Link href="/">
        <Button
          variant={pathname === '/' ? 'default' : 'outline'}
          size="sm"
          className="gap-2"
        >
          <Search className="w-4 h-4" />
          Snippet Matcher
        </Button>
      </Link>
      <Link href="/ask-reviews">
        <Button
          variant={pathname === '/ask-reviews' ? 'default' : 'outline'}
          size="sm"
          className="gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          Ask Reviews
        </Button>
      </Link>
    </div>
  );
}