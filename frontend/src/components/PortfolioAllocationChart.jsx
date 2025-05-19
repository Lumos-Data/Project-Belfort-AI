import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import Card from "./Card";
import useAppStore from "../store/useAppStore";

export default function PortfolioAllocationChart() {
  const { portfolioHistory } = useAppStore();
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
    if (Array.isArray(portfolioHistory) && portfolioHistory.length) {
      const allocations = portfolioHistory.map((entry) => {
        const portfolio = entry?.portfolio || {};
        const items = Array.isArray(portfolio.items) ? portfolio.items : [];

        const allocation = {
          date: entry.date,
          cash: portfolio.cash_balance || 0,
        };

        items.forEach((item) => {
          allocation[item.symbol] = item.current_value;
        });

        return allocation;
      });

      setChartData(allocations);
    }
  }, [portfolioHistory]);

  const stockSymbols = React.useMemo(() => {
    if (!chartData.length) return [];

    const allKeys = Object.keys(chartData[0]);
    return allKeys.filter((key) => key !== "date" && key !== "cash");
  }, [chartData]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(value);
  };

  const formatPercentage = (value) => {
    return value.toFixed(1) + "%";
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum, entry) => sum + (entry.value || 0), 0);

      return (
        <div className="bg-white p-3 border border-gray-200 shadow-md rounded-md">
          <p className="font-medium text-gray-900">{label}</p>
          {Array.isArray(payload) &&
            payload.map((entry, index) => {
              const percentage = total > 0 ? (entry.value / total) * 100 : 0;
              return (
                <p key={index} style={{ color: entry.color }}>
                  {entry.name}: {formatCurrency(entry.value)} (
                  {formatPercentage(percentage)})
                </p>
              );
            })}
          <div className="mt-2 pt-2 border-t border-gray-200">
            <p className="font-medium">Total: {formatCurrency(total)}</p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Portfolio Allocation Over Time
      </h2>

      <div className="bg-gray-50 p-4 rounded-lg" style={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
            stackOffset="expand"
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" />
            <YAxis tickFormatter={(value) => `${(value * 100).toFixed(0)}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="cash" name="Cash" stackId="a" fill="#94A3B8" />
            {Array.isArray(stockSymbols) &&
              stockSymbols.map((symbol, index) => (
                <Bar
                  key={symbol}
                  dataKey={symbol}
                  name={symbol}
                  stackId="a"
                  fill={stockColors[index % stockColors.length]}
                />
              ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
