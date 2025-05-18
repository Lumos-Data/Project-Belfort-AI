// src/components/PortfolioStats.jsx
import React, { useMemo } from "react";
import useAppStore from "../store/useAppStore";

export default function PortfolioStats() {
  const { balance } = useAppStore();

  const totalInvested = useMemo(() => {
    const invested = balance?.invested_amount ?? [];
    return invested.reduce((sum, item) => sum + item.current_value, 0);
  }, [balance]);

  const cash = balance?.cash_amount || 0;
  const total = cash + totalInvested;

  const stats = [
    { label: "Cash", value: `€${cash.toFixed(2)}` },
    { label: "Invested", value: `€${totalInvested.toFixed(2)}` },
    { label: "Total", value: `€${total.toFixed(2)}` },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-white rounded-xl shadow-md p-4">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="flex flex-col items-start bg-gray-50 rounded-lg p-4"
        >
          <span className="text-gray-500 text-sm">{stat.label}</span>
          <span className="text-xl font-semibold text-gray-800">
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
