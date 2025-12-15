'use client';

import { useState } from 'react';
import { Search, Link as LinkIcon } from 'lucide-react';

interface SearchFormProps {
  onAnalyze: (reelUrl: string, query: string) => void;
  loading: boolean;
}

export default function SearchForm({ onAnalyze, loading }: SearchFormProps) {
  const [reelUrl, setReelUrl] = useState('');
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reelUrl.trim() && query.trim()) {
      onAnalyze(reelUrl, query);
    }
  };

  return (
    <div className="glass-effect rounded-3xl p-8 mb-12 border border-white/10 shadow-2xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="reelUrl" className="block text-sm font-semibold text-white mb-3">
            Instagram Reel URL
          </label>
          <div className="relative group">
            <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 group-focus-within:text-white transition-colors" />
            <input
              id="reelUrl"
              type="url"
              value={reelUrl}
              onChange={(e) => setReelUrl(e.target.value)}
              placeholder="https://www.instagram.com/reel/..."
              className="w-full pl-12 pr-4 py-4 bg-neutral-900 border-2 border-white/10 rounded-xl focus:ring-4 focus:ring-white/10 focus:border-white text-white placeholder:text-neutral-500 transition-all outline-none text-base"
              required
              disabled={loading}
            />
          </div>
        </div>

        <div>
          <label htmlFor="query" className="block text-sm font-semibold text-white mb-3">
            What are you looking for?
          </label>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 group-focus-within:text-white transition-colors" />
            <input
              id="query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., dress, shoes, sunglasses, watch..."
              className="w-full pl-12 pr-4 py-4 bg-neutral-900 border-2 border-white/10 rounded-xl focus:ring-4 focus:ring-white/10 focus:border-white text-white placeholder:text-neutral-500 transition-all outline-none text-base"
              required
              disabled={loading}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !reelUrl.trim() || !query.trim()}
          className="w-full bg-white text-black font-bold py-4 px-8 rounded-xl hover:shadow-2xl hover:shadow-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] text-lg relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="relative">
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Reel...
              </span>
            ) : (
              'Find Products'
            )}
          </span>
        </button>
      </form>

      <div className="mt-8 p-5 bg-neutral-900 rounded-xl border border-white/10">
        <p className="text-sm text-neutral-200">
          <strong className="text-white font-semibold">💡 Tip:</strong> Paste an Instagram reel URL and describe what you want to find (e.g., "red dress", "white sneakers", "gold watch")
        </p>
      </div>
    </div>
  );
}
