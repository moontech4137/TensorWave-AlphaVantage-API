'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import {
  getCompanyOverview,
  getTimeSeriesDaily,
  getCompanyLogo,
  CompanyOverview,
  TimeSeriesData,
} from '@/lib/alphavantage';

interface HistoricalPrice {
  date: string;
  close: number;
  volume: number;
  percentageChange: number;
}

export default function StockDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const symbol = params.symbol as string;

  const [overview, setOverview] = useState<CompanyOverview | null>(null);
  const [historicalPrices, setHistoricalPrices] = useState<HistoricalPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStockData() {
      try {
        setLoading(true);
        
        const overviewData = await getCompanyOverview(symbol);
        
        if (!overviewData || !overviewData.Symbol) {
          setError('Unable to fetch company data. Please check your API key.');
          setLoading(false);
          return;
        }
        
        setOverview(overviewData);

        const timeSeriesData = await getTimeSeriesDaily(symbol);
        
        if (timeSeriesData && timeSeriesData['Time Series (Daily)']) {
          const timeSeries: TimeSeriesData = timeSeriesData['Time Series (Daily)'];
          const dates = Object.keys(timeSeries).slice(0, 365);
          
          const prices: HistoricalPrice[] = dates.map((date, index) => {
            const currentClose = parseFloat(timeSeries[date]['4. close']);
            const previousClose = index < dates.length - 1 
              ? parseFloat(timeSeries[dates[index + 1]]['4. close'])
              : currentClose;
            
            const percentageChange = previousClose !== 0
              ? ((currentClose - previousClose) / previousClose) * 100
              : 0;

            return {
              date,
              close: currentClose,
              volume: parseInt(timeSeries[date]['5. volume']),
              percentageChange,
            };
          });

          setHistoricalPrices(prices);
        }
      } catch (err) {
        setError('Failed to load stock data. Verify your API key is valid.');
      } finally {
        setLoading(false);
      }
    }

    if (symbol) {
      fetchStockData();
    }
  }, [symbol]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-800">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={() => router.push('/')}
            className="mb-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg font-medium"
          >
            ← Back to Home
          </button>
          
          <div className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-2xl p-8 animate-pulse border border-blue-100 dark:border-gray-700">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-200 to-purple-200 dark:from-gray-700 dark:to-gray-600 rounded-3xl animate-pulse"></div>
              <div className="flex-1">
                <div className="h-10 bg-gradient-to-r from-blue-200 to-purple-200 dark:from-gray-700 dark:to-gray-600 rounded-lg w-2/3 mb-3 animate-pulse"></div>
                <div className="h-6 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-lg w-1/3 animate-pulse"></div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-6 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-lg w-full animate-pulse"></div>
              <div className="h-6 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-lg w-5/6 animate-pulse"></div>
              <div className="h-6 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-lg w-4/6 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !overview) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={() => router.push('/')}
            className="mb-6 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            ← Back to Home
          </button>
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error || 'Stock data not available'}
          </div>
        </div>
      </div>
    );
  }

  // Prepare chart data (reverse to show chronological order)
  const chartData = [...historicalPrices].reverse().slice(0, 90).map(price => ({
    date: price.date,
    price: price.close,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => router.push('/')}
          className="group mb-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-medium flex items-center gap-2"
        >
          <span className="group-hover:-translate-x-1 transition-transform duration-300">←</span>
          Back to Home
        </button>

        {process.env.NEXT_PUBLIC_ALPHAVANTAGE_API_KEY === 'demo' && symbol !== 'IBM' && (
          <div className="bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 dark:border-yellow-600 text-yellow-800 dark:text-yellow-200 px-6 py-4 rounded-lg mb-6">
            <h3 className="font-bold mb-1">Demo API Key Limitation</h3>
            <p className="mb-2">
              The demo API key only works for IBM stock. To view data for {symbol}, you need to get a free API key from AlphaVantage.
            </p>
            <a
              href="https://www.alphavantage.co/support/#apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold underline hover:text-yellow-900 dark:hover:text-yellow-100"
            >
              Get Free API Key →
            </a>
          </div>
        )}

        <div className="relative bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-2xl p-6 md:p-8 mb-8 overflow-hidden border border-blue-100 dark:border-gray-700">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl -z-0"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-indigo-400/10 to-pink-400/10 rounded-full blur-3xl -z-0"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-8">
              <div className="relative w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 dark:from-gray-700 dark:to-gray-600 rounded-3xl flex items-center justify-center overflow-hidden flex-shrink-0 shadow-lg">
                <Image
                  src={getCompanyLogo(symbol)}
                  alt={`${symbol} logo`}
                  width={96}
                  height={96}
                  className="object-contain p-3"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      target.parentElement.innerHTML = `<span class="text-4xl font-bold bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">${symbol[0]}</span>`;
                    }
                  }}
                />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 via-blue-900 to-indigo-900 dark:from-white dark:via-blue-200 dark:to-indigo-200 bg-clip-text text-transparent mb-3">
                  {overview.Name || 'N/A'}
                </h1>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full text-sm font-semibold shadow-md">
                    {overview.Symbol || 'N/A'}
                  </span>
                  <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full text-sm font-semibold shadow-md">
                    {overview.AssetType || 'N/A'}
                  </span>
                </div>
              </div>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-5 shadow-md border border-blue-100 dark:border-gray-600">
              <h3 className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
                Exchange
              </h3>
              <p className="text-xl font-bold text-gray-800 dark:text-white">
                {overview.Exchange || 'N/A'}
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-5 shadow-md border border-purple-100 dark:border-gray-600">
              <h3 className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-2">
                Sector
              </h3>
              <p className="text-xl font-bold text-gray-800 dark:text-white">
                {overview.Sector || 'N/A'}
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-5 shadow-md border border-green-100 dark:border-gray-600">
              <h3 className="text-sm font-medium text-green-600 dark:text-green-400 mb-2">
                Industry
              </h3>
              <p className="text-xl font-bold text-gray-800 dark:text-white">
                {overview.Industry || 'N/A'}
              </p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-5 shadow-md border border-amber-100 dark:border-gray-600 md:col-span-2 lg:col-span-3">
              <h3 className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-2">
                Market Capitalization
              </h3>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {overview.MarketCapitalization 
                  ? `$${(parseInt(overview.MarketCapitalization) / 1000000000).toFixed(2)}B`
                  : 'N/A'}
              </p>
            </div>
          </div>

          <div className="border-t-2 border-gradient-to-r from-blue-200 via-purple-200 to-pink-200 dark:border-gray-700 pt-6">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
              Company Description
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
              {overview.Description || 'N/A'}
            </p>
          </div>
          </div>
        </div>

        {chartData.length > 0 ? (
          <div className="bg-gradient-to-br from-white to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-2xl p-6 md:p-8 mb-8 border border-indigo-100 dark:border-gray-700">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              Price History (Last 90 Days)
            </h2>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  domain={['auto', 'auto']}
                  tickFormatter={(value) => `$${value.toFixed(2)}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number | undefined) => value !== undefined ? [`$${value.toFixed(2)}`, 'Price'] : ['N/A', 'Price']}
                  labelFormatter={(date) => new Date(date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                />
                <Area 
                  type="monotone" 
                  dataKey="price" 
                  stroke="#3b82f6" 
                  fillOpacity={1} 
                  fill="url(#colorPrice)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="bg-blue-100 dark:bg-blue-900 border border-blue-400 dark:border-blue-600 text-blue-800 dark:text-blue-200 px-6 py-4 rounded-lg mb-8">
            <div>
              <div>
                <h3 className="font-bold mb-1">No Price History Available</h3>
                <p>
                  Price history data is not available for this stock. This may be due to API limitations or the stock symbol may not have time series data available.
                </p>
              </div>
            </div>
          </div>
        )}

        {historicalPrices.length > 0 ? (
          <div className="bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-2xl p-6 md:p-8 border border-purple-100 dark:border-gray-700">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Historical Prices
            </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                  <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Date</th>
                  <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Close Price</th>
                  <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Volume</th>
                  <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Change</th>
                </tr>
              </thead>
              <tbody>
                {historicalPrices.slice(0, 100).map((price, index) => (
                  <tr 
                    key={price.date} 
                    className={`border-b border-gray-100 dark:border-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-gray-700 dark:hover:to-gray-750 transition-all duration-200 ${
                      index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-850'
                    }`}
                  >
                    <td className="py-4 px-6 text-gray-800 dark:text-white font-medium">
                      {new Date(price.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="py-4 px-6 text-right text-gray-800 dark:text-white font-bold text-lg">
                      ${price.close.toFixed(2)}
                    </td>
                    <td className="py-4 px-6 text-right text-gray-600 dark:text-gray-400 font-medium">
                      {price.volume.toLocaleString()}
                    </td>
                    <td className={`py-4 px-6 text-right font-bold text-lg ${
                      price.percentageChange > 0 
                        ? 'text-green-600 dark:text-green-400' 
                        : price.percentageChange < 0
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-gray-600 dark:text-gray-400'
                    }`}>
                      {price.percentageChange > 0 ? '▲ +' : price.percentageChange < 0 ? '▼ ' : ''}
                      {price.percentageChange.toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        ) : (
          <div className="bg-blue-100 dark:bg-blue-900 border border-blue-400 dark:border-blue-600 text-blue-800 dark:text-blue-200 px-6 py-4 rounded-lg">
            <div>
              <div>
                <h3 className="font-bold mb-1">No Historical Data Available</h3>
                <p>
                  Historical price data is not available for this stock. Please verify your API key is valid and has sufficient quota.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
