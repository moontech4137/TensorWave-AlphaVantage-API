import axios from 'axios';

const API_KEY = process.env.NEXT_PUBLIC_ALPHAVANTAGE_API_KEY || 'demo';
const BASE_URL = 'https://www.alphavantage.co/query';

export interface CompanyOverview {
  Symbol: string;
  AssetType: string;
  Name: string;
  Description: string;
  Exchange: string;
  Sector: string;
  Industry: string;
  MarketCapitalization: string;
}

export interface TimeSeriesData {
  [date: string]: {
    '1. open': string;
    '2. high': string;
    '3. low': string;
    '4. close': string;
    '5. volume': string;
  };
}

export interface TimeSeriesResponse {
  'Meta Data': {
    '1. Information': string;
    '2. Symbol': string;
    '3. Last Refreshed': string;
    '4. Output Size': string;
    '5. Time Zone': string;
  };
  'Time Series (Daily)': TimeSeriesData;
}

export async function getCompanyOverview(symbol: string): Promise<CompanyOverview> {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        function: 'OVERVIEW',
        symbol: symbol,
        apikey: API_KEY,
      },
    });
    
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function getTimeSeriesDaily(symbol: string): Promise<TimeSeriesResponse> {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        function: 'TIME_SERIES_DAILY',
        symbol: symbol,
        outputsize: 'full',
        apikey: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
}

export function getCompanyLogo(symbol: string): string {
  const logoSources = [
    `https://assets.parqet.com/logos/symbol/${symbol}?format=png`,
    `https://logo.clearbit.com/${getCompanyDomain(symbol)}`,
  ];
  
  return logoSources[0];
}

function getCompanyDomain(symbol: string): string {
  const domainMap: { [key: string]: string } = {
    'AAPL': 'apple.com',
    'MSFT': 'microsoft.com',
    'GOOGL': 'google.com',
    'AMZN': 'amazon.com',
    'META': 'meta.com',
    'TSLA': 'tesla.com',
    'NVDA': 'nvidia.com',
    'JPM': 'jpmorganchase.com',
    'V': 'visa.com',
    'WMT': 'walmart.com',
    'JNJ': 'jnj.com',
    'PG': 'pg.com',
    'DIS': 'disney.com',
    'NFLX': 'netflix.com',
    'INTC': 'intel.com',
    'BAC': 'bankofamerica.com',
    'KO': 'coca-cola.com',
    'PEP': 'pepsico.com',
  };
  
  return domainMap[symbol] || `${symbol.toLowerCase()}.com`;
}

export const FEATURED_STOCKS = [
  'IBM', 
  'AAPL',
  'MSFT',
  'GOOGL',
  'AMZN',
  'TSLA',
];
