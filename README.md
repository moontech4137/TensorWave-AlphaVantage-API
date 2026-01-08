# TensorWave Stock Tracker

A modern, responsive stock tracking application built with Next.js, TypeScript, and Tailwind CSS. This application provides real-time stock market data powered by the AlphaVantage API.

![TensorWave Stock Tracker](https://img.shields.io/badge/Next.js-15+-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-38B2AC?style=flat-square&logo=tailwind-css)

## Features

### Core Features

- **Homepage with Featured Stocks**: Display of major stocks including AAPL, MSFT, GOOGL, AMZN, TSLA
- **Stock Details Page**: Comprehensive view of individual stocks with:
  - Company overview (symbol, asset type, name, description)
  - Exchange, sector, industry information
  - Market capitalization
  - Historical price data with percentage changes

### Additional Features

- Responsive Design: Fully mobile-friendly with Tailwind CSS breakpoints
- Company Logos: Dynamic logo fetching and display on both homepage and details pages
- Loading Animations: Skeleton loading states while data is being fetched
- Price History Chart: Interactive area chart showing 90-day price trends using Recharts

## Getting Started

### Prerequisites

- Node.js 18+ installed
- AlphaVantage API key (get yours free at [alphavantage.co](https://www.alphavantage.co/support/#apikey))

### Installation

1. Clone the repository:

```bash
git clone https://github.com/moontech4137/TensorWave-AlphaVantage-API.git
cd TensorWave-AlphaVantage-API
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
# Copy the example file
cp .env.example .env.local

# Edit .env.local and add your AlphaVantage API key
NEXT_PUBLIC_ALPHAVANTAGE_API_KEY=your_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
TensorWave-AlphaVantage-API/
├── app/
│   ├── stocks/
│   │   └── [symbol]/
│   │       └── page.tsx          # Stock details page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles
├── lib/
│   └── alphavantage.ts           # AlphaVantage API integration
├── .env.local                    # Environment variables (not in git)
├── .env.example                  # Example environment file
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies
```

## Key Technologies

- **Next.js 15+**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Composable charting library
- **Axios**: HTTP client for API requests
- **AlphaVantage API**: Stock market data provider

## Available Stock Tickers

The application displays the following stocks:

- IBM (International Business Machines Corporation)
- AAPL (Apple Inc.)
- MSFT (Microsoft Corporation)
- GOOGL (Alphabet Inc.)
- AMZN (Amazon.com Inc.)
- TSLA (Tesla Inc.)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## API Rate Limits

**Important**: AlphaVantage free tier has a limit of 25 API calls per day. The application includes small delays between requests to avoid rate limiting. For production use, consider:

- Implementing caching strategies
- Upgrading to a premium API plan
- Using static generation with revalidation

## Design Features

- **Dark Mode Support**: Automatic dark mode detection and styling
- **Hover Effects**: Interactive card animations and transitions
- **Color-Coded Changes**: Green for positive, red for negative price changes
- **Responsive Grid**: Adapts from 1 to 4 columns based on screen size
- **Loading States**: Skeleton screens for better UX

## License

ISC

## Author

TensorWave Development Team

## 🙏 Acknowledgments

- Stock data provided by [AlphaVantage](https://www.alphavantage.co/)
- Company logos from Parqet and Clearbit
- Built as part of the TensorWave Software Engineering Code Challenge
