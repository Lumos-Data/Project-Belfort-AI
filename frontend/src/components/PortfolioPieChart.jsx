// src/components/PortfolioPieChart.jsx
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import useAppStore from "../store/useAppStore";
import Card from "./Card";

const COLORS = [
  "#4F46E5",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
  "#F97316",
  "#6366F1",
];

export default function PortfolioPieChart() {
  const { portfolio } = useAppStore();
  
  // Safely extract holdings data and transform for pie chart
  const data = portfolio?.holdings 
    ? portfolio.holdings.map((item) => ({
        name: item.symbol,
        value: item.currentValue || 0,
      }))
    : [];

  return (
    <Card>
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Portfolio Allocation
      </h2>
      <div className="bg-gray-50 p-4 rounded-lg" style={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(1)}%`
              }
              labelLine={false}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(val) =>
                new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                }).format(val)
              }
            />
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              wrapperStyle={{ marginTop: 8 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
