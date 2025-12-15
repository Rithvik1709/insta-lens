'use client';

import { ExternalLink, ShoppingBag, CheckCircle, XCircle } from 'lucide-react';
import Image from 'next/image';

interface Product {
  title: string;
  link: string;
  image: string;
  price?: string;
  source: string;
  snippet?: string;
}

interface Results {
  success: boolean;
  message: string;
  item_description?: string;
  products: Product[];
}

interface ProductResultsProps {
  results: Results;
  loading: boolean;
}

export default function ProductResults({ results, loading }: ProductResultsProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Analyzing reel and searching for products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-3xl p-8 border border-white/10 shadow-2xl">
      <div className={`flex items-center gap-3 mb-6 p-5 rounded-xl border ${
        results.success ? 'bg-green-500/10 border-green-300/40 text-green-100' : 'bg-red-500/10 border-red-300/40 text-red-100'
      }`}>
        {results.success ? (
          <CheckCircle className="w-6 h-6 text-green-600" />
        ) : (
          <XCircle className="w-6 h-6 text-red-600" />
        )}
        <p className={results.success ? 'text-green-800' : 'text-red-800'}>
          {results.message}
        </p>
      </div>

      {results.item_description && (
        <div className="mb-8 p-6 bg-neutral-900 rounded-xl border border-white/10">
          <h3 className="font-bold text-white mb-3 text-lg">✨ Item Identified</h3>
          <p className="text-neutral-200 leading-relaxed">{results.item_description}</p>
        </div>
      )}

      {results.products && results.products.length > 0 && (
        <div>
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-white" strokeWidth={2.5} />
            Similar Products
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.products.map((product, index) => (
              <div
                key={index}
                className="group bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-white/10 hover:border-white/30 transition-all duration-300 transform hover:scale-[1.02]"
              >
                {product.image && (
                  <div className="relative h-48 bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                )}

                <div className="p-5">
                  <h4 className="font-bold text-white mb-3 line-clamp-2 text-base group-hover:text-neutral-300 transition-colors">
                    {product.title}
                  </h4>
                  
                  {product.price && (
                    <p className="text-xl font-bold text-white mb-3">
                      {product.price}
                    </p>
                  )}

                  <p className="text-sm font-medium text-neutral-400 mb-3">
                    {product.source}
                  </p>

                  {product.snippet && (
                    <p className="text-xs text-neutral-400 mb-4 line-clamp-2 leading-relaxed">
                      {product.snippet}
                    </p>
                  )}

                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-black font-semibold text-sm px-4 py-2.5 rounded-lg hover:shadow-lg hover:shadow-white/20 transition-all transform hover:scale-105"
                  >
                    View Product <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {results.products && results.products.length === 0 && results.success === false && (
        <div className="text-center py-12">
          <p className="text-gray-600">
            Try adjusting your search terms or using a different reel.
          </p>
        </div>
      )}
    </div>
  );
}
