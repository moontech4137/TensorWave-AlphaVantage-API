# TensorWave Stock Tracker - Setup Guide

## Quick Setup

### 1. Get Your Free API Key

1. Visit [AlphaVantage API Key Page](https://www.alphavantage.co/support/#apikey)
2. Enter your email address
3. Click "GET FREE API KEY"
4. Copy the API key they send you

### 2. Configure Your API Key

1. Open the file `.env.local` in your project root
2. Replace `demo` with your actual API key:
   ```
   NEXT_PUBLIC_ALPHAVANTAGE_API_KEY=YOUR_ACTUAL_API_KEY_HERE
   ```
3. Save the file

### 3. Restart the Development Server

```bash
npm run dev
```

## Important Notes

### Demo API Key Limitations

The "demo" API key has severe limitations:

- **Only works for IBM stock**
- Very limited requests per day
- May not return all data fields

### Testing Your Setup

1. Visit http://localhost:3000/test-api to test your API connection
2. Try viewing IBM stock first: http://localhost:3000/stocks/IBM
3. If IBM works but other stocks don't, verify your API key is correct

### Common Issues

**Problem: All stocks show "N/A"**

- Solution: You're using the demo API key. Get a real API key (see step 1 above)

**Problem: No graph appears**

- Solution: The API may not be returning time series data. Check your API key and rate limits

**Problem: "Failed to load stock data"**

- Solution: You may have hit the API rate limit (25 requests/day for free tier)
- Wait 24 hours or upgrade to a premium plan

### API Rate Limits

Free tier limits:

- 25 API calls per day
- 5 API calls per minute

Tips:

- Don't refresh the page too often
- Use the test page to verify your setup before browsing stocks
- Consider caching data if you need more requests

## Project Structure

```
TensorWave-AlphaVantage-API/
├── app/
│   ├── page.tsx              # Homepage with stock grid
│   ├── stocks/[symbol]/page.tsx   # Stock details page
│   └── test-api/page.tsx     # API testing page
├── lib/
│   └── alphavantage.ts       # API integration
└── .env.local                # Your API key (DO NOT COMMIT)
```

## Need Help?

- AlphaVantage Documentation: https://www.alphavantage.co/documentation/
- API Support: https://www.alphavantage.co/support/
