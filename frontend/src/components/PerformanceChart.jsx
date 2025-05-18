// src/components/PerformanceChart.jsx
import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import API from "../api";
import Card from "./Card";

export default function PerformanceChart({ symbol }) {
  const [timeline, setTimeline] = useState([]);
  const [changePercent, setChangePercent] = useState(0);

  useEffect(() => {
    if (!symbol) return;
    // Get one month of data
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 1);
    
    // Make sure we have a numeric ID for the API call
    const productId = symbol.id || symbol;
    
    API.get(`/products/${productId}?from=${startDate.toISOString()}&to=${endDate.toISOString()}&step=1d`).then((res) => {
      const data = res.data.timeline ? res.data.timeline.map((p) => ({
        time: p.date,
        price: p.price,
      })) : [];
      setTimeline(data);
      if (data.length >= 2) {
        const first = data[0].price,
          last = data[data.length - 1].price;
        setChangePercent(((last - first) / first) * 100);
      }
    });
  }, [symbol]);

  return (
    <Card>
      <h2 className="text-2xl font-semibold mb-2 text-gray-800">
        {symbol} Performance
      </h2>
      <div
        className={`flex items-center mb-4 font-medium ${
          changePercent >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {changePercent >= 0 ? "↑" : "↓"} {Math.abs(changePercent).toFixed(2)}%
        This Month
      </div>
      <div className="bg-gray-50 p-4 rounded-lg" style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={timeline}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#4F46E5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
