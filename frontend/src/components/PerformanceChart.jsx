// src/components/PerformanceChart.jsx
import React, { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import api from "../api";

export default function PerformanceChart({ symbol }) {
  const [timeline, setTimeline] = useState([]);
  const [changePercent, setChangePercent] = useState(0);

  useEffect(() => {
    if (!symbol) return;
    api.get(`/products/${symbol}?timeline=true`).then((res) => {
      const data = res.data.timeline.map((p) => ({
        time: p.date,
        price: p.price,
      }));
      setTimeline(data);
      if (data.length >= 2) {
        const first = data[0].price;
        const last = data[data.length - 1].price;
        setChangePercent(((last - first) / first) * 100);
      }
    });
  }, [symbol]);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full md:w-1/2">
      <h2 className="text-2xl font-semibold mb-2">{symbol} Performance</h2>
      <div
        className={`flex items-center mb-4 ${
          changePercent >= 0 ? "text-green-500" : "text-red-500"
        }`}
      >
        <span className="font-bold mr-2">{symbol}</span>
        <span>
          {changePercent >= 0 ? "↑" : "↓"} {changePercent.toFixed(2)}% This
          Month
        </span>
      </div>
      <div className="bg-gray-50 p-4 rounded-lg">
        <LineChart width={400} height={200} data={timeline}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="price" />
        </LineChart>
      </div>
    </div>
  );
}
