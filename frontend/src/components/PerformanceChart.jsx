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
import api from "../api";
import Card from "./Card";

export default function PerformanceChart({ symbol }) {
  const [timeline, setTimeline] = useState([]);
  const [changePercent, setChangePercent] = useState(0);
  const [info, setInfo] = useState();

  useEffect(() => {
    if (!symbol) return;

    api
      .get(`/products/${symbol}`)
      .then((res) => {
        const history = res?.data?.history;

        const data = Array.isArray(history)
          ? history.map((p) => ({
              time: p.timestamp,
              price: p.price,
            }))
          : [];

        setInfo(res.data);
        setTimeline(data);

        if (data.length >= 2) {
          const first = data[0].price;
          const last = data[data.length - 1].price;
          setChangePercent(((last - first) / first) * 100);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch product history:", err);
        setTimeline([]);
        setChangePercent(0);
      });
  }, [symbol]);

  return (
    <Card>
      <h2 className="text-2xl font-semibold mb-2 text-gray-800">
        {info && info.symbol} Performance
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
