const axios =require('axios');
const BASE_URL = 'https://query1.finance.yahoo.com/v8/finance/chart/';

// Indian stock symbols mapping
const STOCK_SYMBOLS = {
  'RELIANCE': 'RELIANCE.NS',
  'TCS': 'TCS.NS',
  'HDFCBANK': 'HDFCBANK.NS',
  'INFY': 'INFY.NS',
  'ICICIBANK': 'ICICIBANK.NS',
  'BHARTIARTL': 'BHARTIARTL.NS',
  'WIPRO': 'WIPRO.NS',
  'TATAMOTORS': 'TATAMOTORS.NS',
  'AXISBANK': 'AXISBANK.NS',
  'SUNPHARMA': 'SUNPHARMA.NS',
  'ADANIPORTS': 'ADANIPORTS.NS',
  'LT': 'LT.NS',
  'MARUTI': 'MARUTI.NS',
  'ASIANPAINT': 'ASIANPAINT.NS'
};
 const fetchStockData = async (symbol) => {
  try {
    const yahooSymbol = STOCK_SYMBOLS[symbol] || `${symbol}.NS`;
    const response = await axios.get(`${BASE_URL}${yahooSymbol}`, {
      params: {
        interval: '1d',
        range: '1d'
      }
    });

    const result = response.data.chart.result[0];
    const quote = result.indicators.quote[0];
    const meta = result.meta;

    return {
     
      symbol: symbol,
      price: meta.regularMarketPrice || quote.close[quote.close.length - 1],
      previousClose: meta.previousClose,
      change: meta.regularMarketPrice - meta.previousClose,
      changePercent: ((meta.regularMarketPrice - meta.previousClose) / meta.previousClose) * 100,
      high: meta.regularMarketDayHigh,
      low: meta.regularMarketDayLow,
      open: meta.regularMarketOpen
    };
  } catch (error) {
    console.error(`Error fetching data for ${symbol}:`, error);
    // Return mock data as fallback
    return generateMockData(symbol);
  }
};
// Fetch multiple stocks
 const fetchMultipleStocks = async (symbols) => {
  try {
    const promises = symbols.map(symbol => fetchStockData(symbol));
    const results = await Promise.all(promises);
    return results;
  } catch (error) {
    console.error('Error fetching multiple stocks:', error);
    return symbols.map(symbol => generateMockData(symbol));
  }
};
const generateMockData = (symbol) => {
  const basePrice = Math.random() * 3000 + 500;
  const change = (Math.random() - 0.5) * 100;
  
  return {
    symbol: symbol,
    price: basePrice,
    previousClose: basePrice - change,
    change: change,
    changePercent: (change / (basePrice - change)) * 100,
    high: basePrice + Math.random() * 50,
    low: basePrice - Math.random() * 50,
    open: basePrice - (Math.random() - 0.5) * 30
  };
};
module.exports = { fetchMultipleStocks ,fetchStockData}; 