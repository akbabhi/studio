'use client';

import { useState, useEffect } from 'react';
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

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const randomTopic = topics[Math.floor(Math.random() * topics.length)];
        const newQuote = await generateMotivationalQuote({ topic: randomTopic });
        setQuoteData(newQuote);
      } catch (error) {
        console.error("Failed to fetch quote:", error);
        setQuoteData(fallbackQuote);
      }
    };

    const fetchInitialQuote = async () => {
        setIsLoading(true);
        await fetchQuote();
        setIsLoading(false);
    }
    fetchInitialQuote();

    const intervalId = setInterval(fetchQuote, 10000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <main className="relative overflow-hidden">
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
