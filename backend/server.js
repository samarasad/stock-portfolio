const express = require("express");
const http = require("http");
const cors = require("cors");
require("dotenv").config();

const { initializeWebSocket } = require("./services/websocketService");
const { fetchMultipleStocks } = require("./services/getStock");
 const { broadcastStockUpdate } = require("./services/websocketService");
//
const app = express();
const server = http.createServer(app);
app.use(cors());
app.use(express.json());
// Initialize websocket
initializeWebSocket(server);

// Fetch stock data
const stockSymbols = [
  "RELIANCE",
  "TCS",
  "HDFCBANK",
  "INFY",
  "ICICIBANK",
  "BHARTIARTL",
  "WIPRO",
  "TATAMOTORS",
  "AXISBANK",
  "SUNPHARMA",
  "ADANIPORTS",
  "LT",
  "MARUTI",
  "ASIANPAINT",
];

// every 10 seconds to simulate stock data updates
setInterval(() => {
  fetchMultipleStocks(stockSymbols)
    .then((stocks) => {
      stocks.forEach((stock) => {
        const updateMessage = {
          type: "STOCK_UPDATE",
          data: {
            symbol: stock.symbol,
            currentPrice: stock.price,
            dayHigh: stock.high,
            dayLow: stock.low,
            lastUpdated: new Date(),
            peRatio: stock.peRatio
          },
        };
        // Broadcast each stock update

        broadcastStockUpdate(updateMessage);
      });
    })
    .catch((error) => {
      console.error("Error fetching multiple stocks:", error);
    });
}, 15000);

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
