'use client';

import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import ProductResults from '@/components/ProductResults';
import { Search } from 'lucide-react';

export default function Home() {
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (reelUrl: string, query: string) => {
    setLoading(true);
    setResults(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          reel_url: reelUrl,
          query: query,
        }),
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Analysis error:', error);
      setResults({
        success: false,
        message: 'Failed to analyze reel. Please check your backend is running.',
        products: [],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[28rem] h-[28rem] bg-white/5 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-[28rem] h-[28rem] bg-white/5 rounded-full blur-3xl opacity-60"></div>
      
      <div className="container mx-auto px-4 py-16 max-w-6xl relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-6 relative">
            <div className="absolute inset-0 bg-white/10 rounded-full blur-2xl opacity-50 animate-pulse"></div>
            <div className="relative bg-white text-black p-4 rounded-2xl shadow-2xl">
              <Search className="w-10 h-10" strokeWidth={2.5} />
            </div>
          </div>
          
          <h1 className="text-7xl font-bold mb-4 tracking-tight text-white">
            InstaLens
          </h1>
          
          <p className="text-xl text-neutral-300 max-w-2xl mx-auto font-medium">
            Discover products from Instagram reels powered by AI vision
          </p>
          
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              <div className="w-2 h-2 bg-neutral-500 rounded-full animate-pulse"></div>
              <span>Real-time Search</span>
            </div>
          </div>
        </div>

        <SearchForm onAnalyze={handleAnalyze} loading={loading} />

        {results && <ProductResults results={results} loading={loading} />}

        <div className="mt-20 text-center">
          <p className="text-sm text-slate-400 font-medium">
            Powered by OpenAI Vision & Google Search
          </p>
        </div>
      </div>
    </main>
  );
}
