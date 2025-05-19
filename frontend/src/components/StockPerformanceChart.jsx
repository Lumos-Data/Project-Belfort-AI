import React, { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import Card from "./Card";
import useAppStore from "../store/useAppStore";

// Component for stock comparison in the dashboard
export function StockComparisonChart() {
  const { portfolioHistory } = useAppStore();
  const [selectedStocks, setSelectedStocks] = useState([]);
  const [availableStocks, setAvailableStocks] = useState([]);
  const [chartData, setChartData] = useState([]);

  const stockColors = [
    "#4F46E5",
    "#10B981",
    "#F59E0B",
    "#EC4899",
    "#8B5CF6",
    "#F43F5E",
  ];

  useEffect(() => {
    if (!Array.isArray(portfolioHistory) || portfolioHistory.length === 0)
      return;

    const stocksMap = new Map();

    portfolioHistory.forEach((entry) => {
      const items = entry?.portfolio?.items;
      if (!Array.isArray(items)) return;

      items.forEach((item) => {
        if (!item?.symbol) return;

        if (!stocksMap.has(item.symbol)) {
          stocksMap.set(item.symbol, {
            symbol: item.symbol,
            name: item.company_name ?? item.symbol,
            productId: item.product_id ?? null,
          });
        }
      });
    });

    const stocks = Array.from(stocksMap.values());
    setAvailableStocks(stocks);

    if (selectedStocks.length === 0 && stocks.length > 0) {
      setSelectedStocks(stocks.slice(0, 3).map((stock) => stock.symbol));
    }
  }, [portfolioHistory, selectedStocks.length]);

  useEffect(() => {
    if (!Array.isArray(portfolioHistory) || portfolioHistory.length === 0)
      return;
    if (!Array.isArray(selectedStocks) || selectedStocks.length === 0) return;

    const dateValueMap = new Map();

    portfolioHistory.forEach((entry) => {
      const items = entry?.portfolio?.items;
      const entryDate = entry?.date;
      if (!Array.isArray(items) || !entryDate) return;

      const dataByDate = {};

      items.forEach((item) => {
        if (!item?.symbol) return;

        if (selectedStocks.includes(item.symbol)) {
          dataByDate[item.symbol] = {
            value: item?.current_value ?? 0,
            price: item?.current_price ?? 0,
            profitLossPercent: item?.profit_loss_percent ?? 0,
          };
        }
      });

      if (Object.keys(dataByDate).length > 0) {
        dateValueMap.set(entryDate, dataByDate);
      }
    });

    const chartDataArray = Array.from(dateValueMap.entries()).map(
      ([date, stocksData]) => {
        const dataPoint = { date };

        Object.entries(stocksData).forEach(([symbol, data]) => {
          dataPoint[`${symbol}_value`] = data.value;
          dataPoint[`${symbol}_price`] = data.price;
          dataPoint[`${symbol}_percent`] = data.profitLossPercent;
        });

        return dataPoint;
      }
    );

    setChartData(chartDataArray);
  }, [portfolioHistory, selectedStocks]);

  const handleStockToggle = (symbol) => {
    setSelectedStocks((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol]
    );
  };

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
          {payload.map((entry, index) => {
            const symbol = entry.dataKey.split("_")[0];
            return (
              <p key={index} style={{ color: entry.color }}>
                {symbol}: {formatCurrency(entry.value)}
              </p>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">
          Stock Allocation
        </h2>
        <div className="flex flex-wrap gap-2">
          {availableStocks.map((stock, index) => (
            <button
              key={stock.symbol}
              onClick={() => handleStockToggle(stock.symbol)}
              className={`px-3 py-1 text-sm rounded-full ${
                selectedStocks.includes(stock.symbol)
                  ? `text-white`
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              style={{
                backgroundColor: selectedStocks.includes(stock.symbol)
                  ? stockColors[index % stockColors.length]
                  : undefined,
              }}
            >
              {stock.symbol}
            </button>
          ))}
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
            {selectedStocks.map((symbol, index) => (
              <Line
                key={symbol}
                type="monotone"
                dataKey={`${symbol}_value`}
                name={symbol}
                stroke={stockColors[index % stockColors.length]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

// Component for individual stock performance on the Stocks page
export default function StockPerformanceChart({ data, symbol }) {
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
          <p className="text-indigo-600 font-medium">
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
      >
        <defs>
          <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="date" tick={{ fontSize: 12 }} />
        <YAxis
          tickFormatter={(value) => formatCurrency(value)}
          width={80}
          domain={["auto", "auto"]}
          tick={{ fontSize: 12 }}
        />
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="price"
          name={symbol}
          stroke="#4F46E5"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorPrice)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
