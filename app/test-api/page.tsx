'use client';

import { useState } from 'react';
import { getCompanyOverview } from '@/lib/alphavantage';

export default function TestAPIPage() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testAPI = async () => {
    setLoading(true);
    setResult('Testing API...');
    
    try {
      // Test with IBM first (works with demo key)
      const data = await getCompanyOverview('IBM');
      setResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setResult(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
          API Test Page
        </h1>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-4">
          <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
            Current API Key
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            {process.env.NEXT_PUBLIC_ALPHAVANTAGE_API_KEY || 'Not set'}
          </p>
          
          <button
            onClick={testAPI}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? 'Testing...' : 'Test API (IBM)'}
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
            API Response
          </h2>
          <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-auto text-sm text-gray-800 dark:text-white">
            {result || 'Click the button to test the API'}
          </pre>
        </div>

        <div className="mt-6 bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 dark:border-yellow-600 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-yellow-800 dark:text-yellow-200">
            Important: Get Your Free API Key
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-yellow-700 dark:text-yellow-300">
            <li>Visit <a href="https://www.alphavantage.co/support/#apikey" target="_blank" rel="noopener noreferrer" className="underline">AlphaVantage API Key Page</a></li>
            <li>Submit your email to receive a free API key</li>
            <li>Update <code className="bg-yellow-200 dark:bg-yellow-800 px-1 rounded">.env.local</code> with your key</li>
            <li>Restart the development server</li>
          </ol>
          <p className="mt-4 text-yellow-700 dark:text-yellow-300">
            Demo key is limited to IBM stock only. A free API key is required for full functionality.
          </p>
        </div>

        <div className="mt-4">
          <a href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
