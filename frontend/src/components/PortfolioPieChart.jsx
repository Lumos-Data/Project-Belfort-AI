// src/components/PortfolioPieChart.jsx
import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import useAppStore from "../store/useAppStore";

export default function PortfolioPieChart() {
  const { balance } = useAppStore();
  const data =
    balance?.invested_amount.map((i) => ({
      name: i.product_id,
      value: i.current_value,
    })) || [];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-full md:w-1/2">
      <h2 className="text-2xl font-semibold mb-4">Portfolio Allocation</h2>
      <div className="flex justify-center items-center bg-gray-50 p-4 rounded-lg">
        <PieChart width={400} height={250}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </div>
    </div>
  );
}
