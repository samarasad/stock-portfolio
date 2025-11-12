import React, { useState, useEffect } from "react";
import webSocketService from "../services/websocket";
import {
  Briefcase,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  Calendar,
} from "lucide-react";

const Portfolio = () => {
  const [holdings, setHoldings] = useState([]);
  const [portfolioStats, setPortfolioStats] = useState({});

  useEffect(() => {
    webSocketService.connect();

    const unsubscribe = webSocketService.subscribe((stockData) => {
      console.log("Received stock update via WS:", stockData);

      // Update holdings on real-time update
      setHoldings((prev) => {
        const updated = prev.map((h) =>
          h.symbol === stockData.symbol
            ? { ...h, cmp: stockData.currentPrice }
            : h
        );

        calculateStats(updated);
        return updated;
      });
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // load default data
  useEffect(() => {
    const saved = localStorage.getItem("portfolio");

    const defaultHoldings = [
      {
        symbol: "RELIANCE",
        stock: "Reliance Industries",
        sector: "Conglomerate",
        avgPrice: 2300,
        qty: 50,
        exchange: "NSE",
        cmp: null,
        invested: 2300 * 50,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "TCS",
        stock: "Tata Consultancy Services",
        sector: "Technology",
        avgPrice: 3500,
        qty: 25,
        exchange: "NSE",
        cmp: null,
        invested: 3500 * 25,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "HDFCBANK",
        stock: "HDFC Bank",
        sector: "Financials",
        avgPrice: 1600,
        qty: 100,
        exchange: "NSE",
        cmp: null,
        invested: 1600 * 100,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "INFY",
        stock: "Infosys",
        sector: "Technology",
        avgPrice: 1480,
        qty: 75,
        exchange: "NSE",
        cmp: null,
        invested: 1480 * 75,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "ICICIBANK",
        stock: "ICICI Bank",
        sector: "Financials",
        avgPrice: 700,
        qty: 100,
        exchange: "NSE",
        cmp: null,
        invested: 700 * 100,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "BHARTIARTL",
        stock: "Bharti Airtel",
        sector: "Telecommunications",
        avgPrice: 600,
        qty: 80,
        exchange: "NSE",
        cmp: null,
        invested: 700 * 100,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "WIPRO",
        stock: "Wipro",
        sector: "Technology",
        avgPrice: 450,
        qty: 60,
        exchange: "NSE",
        cmp: null,
        invested: 450 * 60,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "TATAMOTORS",
        stock: "Tata Motors",
        sector: "Automobile",
        avgPrice: 350,
        qty: 40,
        exchange: "NSE",
        cmp: null,
        invested: 350 * 40,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "AXISBANK",
        stock: "Axis Bank",
        sector: "Financials",
        avgPrice: 700,
        qty: 100,
        exchange: "NSE",
        cmp: null,
        invested: 700 * 100,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "SUNPHARMA",
        stock: "Sun Pharmaceutical",
        sector: "Pharmaceuticals",
        avgPrice: 800,
        qty: 50,
        exchange: "NSE",
        cmp: null,
        invested: 800 * 50,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "ADANIPORTS",
        stock: "Adani Ports & SEZ",
        sector: "Infrastructure",
        avgPrice: 600,
        qty: 70,
        exchange: "NSE",
        cmp: null,
        invested: 600 * 70,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "LT",
        stock: "Larsen & Toubro",
        sector: "Infrastructure",
        avgPrice: 1500,
        qty: 30,
        exchange: "NSE",
        cmp: null,
        invested: 1500 * 30,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "ASIANPAINT",
        stock: "Asian Paints",
        sector: "Consumer Goods",
        avgPrice: 3000,
        qty: 20,
        exchange: "NSE",
        cmp: null,
        invested: 3000 * 20,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "SBIN",
        stock: "State Bank of India",
        sector: "Financials",
        avgPrice: 600,
        qty: 100,
        exchange: "NSE",
        cmp: null,
        invested: 600 * 100,
        peRatio: null,
        latestEarnings: null,
      },
      {
        symbol: "MARUTI",
        stock: "Maruti Suzuki",
        sector: "Automobile",
        avgPrice: 7500,
        qty: 15,
        exchange: "NSE",
        cmp: null,
        invested: 7500 * 15,
        peRatio: null,
        latestEarnings: null,
      },
    ];

    const portfolio = saved ? JSON.parse(saved) : defaultHoldings;

    setHoldings(portfolio);
    calculateStats(portfolio);

    // simulate CMP updates every 10 seconds
    const interval = setInterval(() => {
      setHoldings((prev) => {
        const updated = prev.map((h) => ({
          ...h,
          cmp: h.cmp
            ? h.cmp + (Math.random() - 0.5) * 20
            : h.avgPrice + (Math.random() - 0.5) * 30,
        }));

        calculateStats(updated);
        return updated;
      });
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // totl Portfolio Stats
  const calculateStats = (portfolio) => {
    const totalInvested = portfolio.reduce(
      (sum, h) => sum + h.avgPrice * h.qty,
      0
    );

    const currentValue = portfolio.reduce(
      (sum, h) => sum + (h.cmp || 0) * h.qty,
      0
    );

    const totalGainLoss = currentValue - totalInvested;

    const totalGainLossPercent =
      totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;

    setPortfolioStats({
      totalInvested,
      currentValue,
      totalGainLoss,
      totalGainLossPercent,

      // Placeholder for now (can replace with real data later)
      dayChange: (Math.random() - 0.5) * 5000,
      dayChangePercent: (Math.random() - 0.5) * 2,
    });
  };

  const calculateHoldingStats = (holding, totalInvestment) => {
    const invested = holding.avgPrice * holding.qty;
    const presentValue = holding.cmp ? holding.cmp * holding.qty : 0;

    const gainLoss = presentValue - invested;

    const gainLossPercent = invested > 0 ? (gainLoss / invested) * 100 : 0;

    const portfolioPercentage =
      totalInvestment > 0 ? (invested / totalInvestment) * 100 : 0;

    return {
      invested,
      presentValue,
      gainLoss,
      gainLossPercent,
      portfolioPercentage,
    };
  };

  const totalInvestment = portfolioStats.totalInvested || 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <Briefcase className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              My Portfolio
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and manage your investments
            </p>
          </div>
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8" />
            <Briefcase className="w-6 h-6 opacity-50" />
          </div>
          <p className="text-sm opacity-90 mb-1">Total Invested</p>
          <p className="text-2xl font-bold">
            ₹
            {portfolioStats.totalInvested?.toLocaleString("en-IN", {
              maximumFractionDigits: 0,
            })}
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8" />
            <DollarSign className="w-6 h-6 opacity-50" />
          </div>
          <p className="text-sm opacity-90 mb-1">Current Value</p>
          <p className="text-2xl font-bold">
            ₹
            {portfolioStats.currentValue?.toLocaleString("en-IN", {
              maximumFractionDigits: 0,
            })}
          </p>
        </div>

        <div
          className={`bg-gradient-to-br rounded-xl shadow-lg p-6 text-white ${
            portfolioStats.totalGainLoss >= 0
              ? "from-emerald-500 to-emerald-600"
              : "from-red-500 to-red-600"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            {portfolioStats.totalGainLoss >= 0 ? (
              <TrendingUp className="w-8 h-8" />
            ) : (
              <TrendingDown className="w-8 h-8" />
            )}
            <Percent className="w-6 h-6 opacity-50" />
          </div>
          <p className="text-sm opacity-90 mb-1">Total Gain/Loss</p>
          <p className="text-2xl font-bold">
            ₹
            {Math.abs(portfolioStats.totalGainLoss || 0).toLocaleString(
              "en-IN",
              { maximumFractionDigits: 0 }
            )}
          </p>
          <p className="text-sm opacity-90">
            {portfolioStats.totalGainLoss >= 0 ? "+" : "-"}
            {Math.abs(portfolioStats.totalGainLossPercent || 0).toFixed(2)}%
          </p>
        </div>

        <div
          className={`bg-gradient-to-br rounded-xl shadow-lg p-6 text-white ${
            portfolioStats.dayChange >= 0
              ? "from-purple-500 to-purple-600"
              : "from-orange-500 to-orange-600"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8" />
            <TrendingUp className="w-6 h-6 opacity-50" />
          </div>
          <p className="text-sm opacity-90 mb-1">Today's Change</p>
          <p className="text-2xl font-bold">
            ₹
            {Math.abs(portfolioStats.dayChange || 0).toLocaleString("en-IN", {
              maximumFractionDigits: 0,
            })}
          </p>
          <p className="text-sm opacity-90">
            {portfolioStats.dayChange >= 0 ? "+" : "-"}
            {Math.abs(portfolioStats.dayChangePercent || 0).toFixed(2)}%
          </p>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Holdings
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">
                  Stock
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  Avg. Price
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  Qty
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  Invested
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  Portfolio %
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  NSE/BSE
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  CMP
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  P Value
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  Gain/Loss
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  P/E Ratio
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400">
                  L Earnings
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {holdings.map((holding) => {
                const stats = calculateHoldingStats(holding, totalInvestment);

                return (
                  <tr
                    key={holding.symbol}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    {/* STOCK */}
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold">
                        {holding.symbol}
                      </div>
                      <div className="text-xs text-gray-500">
                        {holding.stock}
                      </div>
                      <div className="text-xs text-gray-400">
                        {holding.sector}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-right">
                      ₹{holding.avgPrice}
                    </td>

                    <td className="px-6 py-4 text-right">{holding.qty}</td>

                    <td className="px-6 py-4 text-right">
                      ₹{stats.invested.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-4 text-right">
                      {stats.portfolioPercentage.toFixed(2)}%
                    </td>

                    <td className="px-6 py-4 text-right">{holding.exchange}</td>

                    <td className="px-6 py-4 text-right">
                      {holding.cmp ? `₹${holding.cmp.toFixed(2)}` : "—"}
                    </td>

                    <td className="px-6 py-4 text-right">
                      {stats.presentValue
                        ? `₹${stats.presentValue.toLocaleString("en-IN")}`
                        : "—"}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div
                        className={
                          stats.gainLoss >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }
                      >
                        {stats.gainLoss >= 0 ? "+" : ""}₹
                        {stats.gainLoss.toLocaleString("en-IN")}
                      </div>
                      <div
                        className={
                          stats.gainLoss >= 0
                            ? "text-green-600 text-xs"
                            : "text-red-600 text-xs"
                        }
                      >
                        ({stats.gainLossPercent.toFixed(2)}%)
                      </div>
                    </td>

                    <td className="px-6 py-4 text-right">
                      {holding.peRatio || "—"}
                    </td>

                    <td className="px-6 py-4 text-right">
                      {holding.latestEarnings || "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
