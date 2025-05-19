// src/components/PortfolioStats.jsx
import React, { useMemo } from "react";
import useAppStore from "../store/useAppStore";
import { FaMoneyBillWave } from "react-icons/fa";
import { MdPieChart } from "react-icons/md";
import { RiFunctionLine } from "react-icons/ri";

export default function PortfolioStats() {
  const { balance } = useAppStore();

  const totalInvested = useMemo(() => {
    if (!Array.isArray(balance?.invested_amount)) return 0;

    return balance.invested_amount.reduce((sum, i) => {
      return sum + (i?.current_value ?? 0);
    }, 0);
  }, [balance]);

  const cash = balance?.cash_balance || 0;
  const total = cash + totalInvested;

  const formatNumber = (num) => {
    const parts = num.toFixed(2).split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  };

  const stats = [
    {
      icon: (
        <FaMoneyBillWave
          style={{ display: "inline-block" }}
          className="text-green-500"
        />
      ),
      label: "Cash Balance",
      value: `€ ${formatNumber(cash)}`,
    },
    {
      icon: (
        <MdPieChart
          style={{ display: "inline-block" }}
          className="text-green-500"
        />
      ),
      label: "Portfolio Value / Invested",
      value: `€ ${formatNumber(totalInvested)}`,
    },
    {
      icon: (
        <RiFunctionLine
          style={{ display: "inline-block" }}
          className="text-green-500"
        />
      ),
      label: "Sum",
      value: `€ ${formatNumber(total)}`,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 bg-white rounded-xl shadow-md p-4">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="flex flex-col items-start bg-gray-50 rounded-lg p-4"
        >
          <span className="text-gray-500 text-sm">
            {stat.icon} {stat.label}
          </span>
          <span className="text-xl font-semibold text-gray-800">
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
