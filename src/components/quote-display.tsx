'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

type QuoteDisplayProps = {
  quote?: string;
  author?: string;
  isLoading: boolean;
};

export function QuoteDisplay({ quote, author, isLoading }: QuoteDisplayProps) {
  if (isLoading) {
    return (
      <Card className="w-full max-w-4xl bg-black/20 backdrop-blur-lg border-white/10 shadow-2xl shadow-primary/10 rounded-2xl">
        <CardContent className="p-8 md:p-12 min-h-[20rem] flex flex-col justify-center">
          <Skeleton className="h-20 w-full mb-8" />
          <Skeleton className="h-8 w-1/3 self-center" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000 ease-in-out">
      <Card className="w-full max-w-4xl bg-black/20 backdrop-blur-lg border-white/10 shadow-2xl shadow-primary/10 rounded-2xl">
        <CardContent className="p-8 md:p-12 text-center min-h-[20rem] flex flex-col justify-center items-center">
          {quote && (
            <blockquote className="text-3xl md:text-5xl font-headline text-primary mb-8 [text-shadow:0_0_15px_hsl(var(--primary)/0.6)]">
              “{quote}”
            </blockquote>
          )}
          {author && (
            <cite className="text-lg md:text-xl font-body text-[hsl(var(--accent))] not-italic [text-shadow:0_0_10px_hsl(var(--accent)/0.6)]">
              — {author}
            </cite>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
