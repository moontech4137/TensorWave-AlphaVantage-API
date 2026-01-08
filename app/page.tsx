'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FEATURED_STOCKS, getCompanyOverview, getCompanyLogo, CompanyOverview } from '@/lib/alphavantage';

interface StockCard {
  symbol: string;
  name: string;
  price: string;
  sector: string;
  logo: string;
}

export default function Home() {
  const [stocks, setStocks] = useState<StockCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStocks() {
      try {
        setLoading(true);
        const stockPromises = FEATURED_STOCKS.map(async (symbol) => {
          try {
            const overview = await getCompanyOverview(symbol);
            await new Promise(resolve => setTimeout(resolve, 100));
            
            return {
              symbol: symbol,
              name: overview.Name || 'N/A',
              price: 'Loading...',
              sector: overview.Sector || 'N/A',
              logo: getCompanyLogo(symbol),
            };
          } catch (err) {
            return {
              symbol: symbol,
              name: symbol,
              price: 'N/A',
              sector: 'N/A',
              logo: getCompanyLogo(symbol),
            };
          }
        });

        const stockData = await Promise.all(stockPromises);
        setStocks(stockData);
      } catch (err) {
        setError('Failed to load stock data');
      } finally {
        setLoading(false);
      }
    }

    fetchStocks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-800">
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-800 dark:via-indigo-800 dark:to-purple-800 shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]"></div>
        <div className="container mx-auto px-4 py-8 md:py-12 relative z-10">
          <div className="mb-3">
            <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg mb-3">
              TensorWave Stock Tracker
            </h1>
            <p className="text-blue-100 text-base md:text-lg">
              Real-time stock market data powered by AlphaVantage API
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {process.env.NEXT_PUBLIC_ALPHAVANTAGE_API_KEY === 'demo' && (
          <div className="bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 dark:border-yellow-600 text-yellow-800 dark:text-yellow-200 px-6 py-4 rounded-lg mb-6">
            <h3 className="font-bold mb-1">Demo API Key Active</h3>
            <p className="mb-2">
              Limited functionality. Only IBM stock is available with the demo key. Get a free API key for full access.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.alphavantage.co/support/#apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold underline hover:text-yellow-900 dark:hover:text-yellow-100"
              >
                Get Free API Key →
              </a>
              <a
                href="/test-api"
                className="text-sm font-semibold underline hover:text-yellow-900 dark:hover:text-yellow-100"
              >
                Test API →
              </a>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 animate-pulse"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
              </div>
            ))
          ) : (
            stocks.map((stock, index) => (
              <Link
                key={stock.symbol}
                href={`/stocks/${stock.symbol}`}
                className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl p-6 transform transition-all duration-500 cursor-pointer group overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="relative w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center overflow-hidden shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src={stock.logo}
                        alt={`${stock.symbol} logo`}
                        width={64}
                        height={64}
                        className="object-contain p-2"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          if (target.parentElement) {
                            target.parentElement.innerHTML = `<span class="text-2xl font-bold bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">${stock.symbol[0]}</span>`;
                          }
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-gray-800 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                        {stock.symbol}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                        {stock.name}
                      </p>
                    </div>
                  </div>
                  <div className="mb-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Sector: <span className="font-medium text-gray-800 dark:text-gray-200">{stock.sector}</span>
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-blue-600 dark:text-blue-400 font-medium text-sm group-hover:underline">
                      View Details →
                    </span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </main>

      <footer className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-900 dark:via-indigo-900 dark:to-purple-900 shadow-2xl mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-white font-medium text-lg mb-2">Data provided by AlphaVantage API</p>
          <p className="text-blue-100 text-sm">Built with Next.js, TypeScript & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
