// src/components/PortfolioStats.jsx
import React, { useMemo } from "react";
import useAppStore from "../store/useAppStore";

export default function PortfolioStats() {
  const { balance } = useAppStore();

  const totalInvested = useMemo(
    () =>
      balance?.invested_amount.reduce((sum, i) => sum + i.current_value, 0) ||
      0,
    [balance]
  );
  const cash = balance?.cash_balance || 0;
  const total = cash + totalInvested;

  const formatNumber = (num) => {
    const parts = num.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  const stats = [
    { label: "Cash", value: `€ ${formatNumber(cash)}` },
    { label: "Invested", value: `€ ${formatNumber(totalInvested)}` },
    { label: "Total", value: `€ ${formatNumber(total)}` },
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
