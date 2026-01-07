# TensorWave Software Engineering Code Challenge

## Overview

Create a React application (Next.js preferred but not required). If you end up using Next.js, choose either the app or pages router. Both are acceptable for this coding challenge.

For this coding challenge you will be utilizing the AlphaVantage API, which provides stock market related information and data.

**AlphaVantage API Documentation:** https://www.alphavantage.co/documentation/

**Get a free AlphaVantage API Key:** https://www.alphavantage.co/support/#apikey

**Example:** https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=IBM&outputsize=full&apikey=demo

## Requirements

### Homepage
- Display at least 15 stocks (tickers) of your choosing on the homepage in one of the following formats:
  - Table
  - Tiles
  - Cards
- If a user clicks on any one of the stocks (tickers) on your homepage, route them to the stock details page

### Stock Details Page
- Load the Company Overview from the AlphaVantage API
- Load prices (time_series_daily) from the AlphaVantage API
- Show the company symbol, asset type, name, description, exchange, sector, industry and market capitalization
  - If any of this information is not available then display "N/A" instead
- Show a list of historical prices (time_series_daily)
- For each historical price item show the following:
  - Date
  - Close price
  - Volume
  - Percentage change in price from the previous day
- Style each page so it looks nice and presentable, be creative :)

## Bonus Points

- Make the application responsive (mobile friendly)
- Get logos for all the companies/stocks and display them on the homepage as well as the stock-details page
- Show a fancy loading animation while data is being loaded
- Chart the price history in a line graph

## Deliverable

Share a public GitHub repository link with your final project code