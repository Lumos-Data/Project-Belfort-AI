import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import Card from "./Card";
import useAppStore from "../store/useAppStore";

export default function PortfolioHistoryChart() {
  const [timeRange, setTimeRange] = useState("30d");
  const { portfolioHistory, fetchPortfolioHistory } = useAppStore();
  const [chartData, setChartData] = useState([]);
  const [stockChartData, setStockChartData] = useState([]);

  useEffect(() => {
    const toDate = new Date();
    const fromDate = new Date();

    switch (timeRange) {
      case "7d":
        fromDate.setDate(fromDate.getDate() - 7);
        break;
      case "30d":
        fromDate.setDate(fromDate.getDate() - 30);
        break;
      case "3m":
        fromDate.setMonth(fromDate.getMonth() - 3);
        break;
      case "1y":
        fromDate.setFullYear(fromDate.getFullYear() - 1);
        break;
      default:
        fromDate.setDate(fromDate.getDate() - 30);
    }

    const fromDateStr = fromDate.toISOString().split("T")[0];
    const toDateStr = toDate.toISOString().split("T")[0];

    fetchPortfolioHistory(fromDateStr, toDateStr);
  }, [timeRange, fetchPortfolioHistory]);

  useEffect(() => {
    if (!Array.isArray(portfolioHistory) || portfolioHistory.length === 0)
      return;

    // Format chart-level data
    const formattedData = portfolioHistory.map((entry) => ({
      date: entry?.date,
      totalAssets: entry?.portfolio?.total_assets ?? 0,
      cashBalance: entry?.portfolio?.cash_balance ?? 0,
      portfolioValue: entry?.portfolio?.total_portfolio_value ?? 0,
    }));

    setChartData(formattedData);

    // Prepare per-stock timeseries data
    const stocksData = {};

    portfolioHistory.forEach((entry) => {
      const items = entry?.portfolio?.items;
      if (!Array.isArray(items)) return;

      items.forEach((item) => {
        if (!item?.symbol) return;

        if (!stocksData[item.symbol]) {
          stocksData[item.symbol] = {
            symbol: item.symbol,
            name: item.company_name ?? item.symbol,
            data: [],
          };
        }

        stocksData[item.symbol].data.push({
          date: entry.date,
          value: item.current_value ?? 0,
          price: item.current_price ?? 0,
          profitLossPercent: item.profit_loss_percent ?? 0,
        });
      });
    });

    setStockChartData(Object.values(stocksData));
  }, [portfolioHistory]);

  const calculateChangePercent = () => {
    if (chartData.length < 2) return 0;

    const firstValue = chartData[0].totalAssets;
    const lastValue = chartData[chartData.length - 1].totalAssets;

    return ((lastValue - firstValue) / firstValue) * 100;
  };

  const changePercent = calculateChangePercent();

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(value);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-md rounded-md">
          <p className="font-medium text-gray-900">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">Development</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setTimeRange("7d")}
            className={`px-3 py-1 rounded-md ${
              timeRange === "7d"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            7D
          </button>
          <button
            onClick={() => setTimeRange("30d")}
            className={`px-3 py-1 rounded-md ${
              timeRange === "30d"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            30D
          </button>
          <button
            onClick={() => setTimeRange("3m")}
            className={`px-3 py-1 rounded-md ${
              timeRange === "3m"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            3M
          </button>
          <button
            onClick={() => setTimeRange("1y")}
            className={`px-3 py-1 rounded-md ${
              timeRange === "1y"
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            1Y
          </button>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg" style={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" />
            <YAxis
              width={80}
              tickFormatter={(value) => formatCurrency(value)}
              domain={["auto", "auto"]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line
              type="monotone"
              dataKey="totalAssets"
              name="Sum"
              stroke="#4F46E5"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="portfolioValue"
              name="Portfolio Value"
              stroke="#10B981"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="cashBalance"
              name="Cash Balance"
              stroke="#F59E0B"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
