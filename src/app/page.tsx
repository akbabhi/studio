'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { generateMotivationalQuote, type GenerateMotivationalQuoteOutput } from '@/ai/flows/generate-motivational-quote';
import { AnimatedBackground } from '@/components/animated-background';
import { QuoteDisplay } from '@/components/quote-display';

const topics = ['creativity', 'success', 'perseverance', 'dreams', 'courage', 'innovation', 'leadership', 'happiness'];
const fallbackQuote: GenerateMotivationalQuoteOutput = {
    quote: "The best way to predict the future is to create it.",
    author: "Peter Drucker"
};

export default function Home() {
  const [quoteData, setQuoteData] = useState<GenerateMotivationalQuoteOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchQuote = useCallback(async () => {
    setIsLoading(true);
    try {
      const randomTopic = topics[Math.floor(Math.random() * topics.length)];
      const newQuote = await generateMotivationalQuote({ topic: randomTopic });
      setQuoteData(newQuote);
    } catch (error) {
      console.error("Failed to fetch quote:", error);
      setQuoteData(fallbackQuote);
    } finally {
        setIsLoading(false);
    }
  }, []);

  const resetInterval = useCallback(() => {
    if (intervalRef.current) {
        clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(fetchQuote, 10000);
  }, [fetchQuote]);

  useEffect(() => {
    fetchQuote();
    resetInterval();
    return () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };
  }, [fetchQuote, resetInterval]);
  
  const handleNextQuote = () => {
    fetchQuote();
    resetInterval();
  };


  return (
    <main className="relative overflow-hidden cursor-pointer" onClick={handleNextQuote}>
      <AnimatedBackground />
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-8">
        <QuoteDisplay
          key={quoteData?.quote}
          isLoading={isLoading}
          quote={quoteData?.quote}
          author={quoteData?.author}
        />
      </div>
    </main>
  );
}
