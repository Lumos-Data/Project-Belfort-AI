// src/components/StockList.jsx
import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import useAppStore from "../store/useAppStore";
import Card from "./Card";

export default function StockList() {
  const { balance } = useAppStore();

  const totalValue = balance?.total_portfolio_value ?? 0;

  const data = React.useMemo(() => {
    if (!Array.isArray(balance?.invested_amount)) return [];

    return balance.invested_amount.map((i) => ({
      name: `${i?.company_name ?? "Unknown"} ${i?.symbol ?? ""}`,
      value: i?.current_price ?? 0,
      percent: totalValue ? ((i?.current_value ?? 0) / totalValue) * 100 : 0,
      change: i?.profit_loss_percent ?? 0,
      qty: i?.quantity ?? 0,
      total_value: i?.current_value ?? 0,
    }));
  }, [balance, totalValue]);

  const [sortConfig, setSortConfig] = React.useState({
    key: "change",
    direction: "desc",
  });

  const sorted = React.useMemo(() => {
    const arr = [...data];
    arr.sort(
      (a, b) =>
        (a[sortConfig.key] - b[sortConfig.key]) *
        (sortConfig.direction === "asc" ? 1 : -1)
    );
    return arr;
  }, [data, sortConfig]);

  const requestSort = (key) =>
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "desc" ? "asc" : "desc",
    }));

  const indicator = (key) =>
    sortConfig.key === key ? (
      sortConfig.direction === "desc" ? (
        <ChevronDown className="inline-block ml-1 h-4 w-4 text-gray-500" />
      ) : (
        <ChevronUp className="inline-block ml-1 h-4 w-4 text-gray-500" />
      )
    ) : null;

  return (
    <Card className="overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Portfolio</h2>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {[
              "Name",
              "Current price",
              "QTY",
              "Current value",
              "% of Assets",
            ].map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 text-sm font-medium text-gray-600 uppercase text-left"
              >
                {h}
              </th>
            ))}
            <th
              onClick={() => requestSort("change")}
              className="px-4 py-3 text-sm font-medium text-gray-600 uppercase text-right cursor-pointer select-none"
            >
              Change {indicator("change")}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sorted.map((r, i) => (
            <tr
              key={r.name}
              className={`${
                i % 2 === 0 ? "bg-white" : "bg-gray-50"
              } hover:bg-gray-100 transition-colors`}
            >
              <td className="px-4 py-3 text-sm font-semibold text-gray-800">
                {r.name}
              </td>
              <td className="px-4 py-3 text-sm text-gray-700 text-right">
                ${r.value.toFixed(2)}
              </td>
              <td className="px-4 py-3 text-sm font-semibold text-gray-800">
                {r.qty}
              </td>
              <td className="px-4 py-3 text-sm font-semibold text-gray-800">
                ${r.total_value.toFixed(2)}
              </td>
              <td className="px-4 py-3 text-sm text-gray-700 text-right">
                {r.percent.toFixed(2)}%
              </td>
              <td
                className={`px-4 py-3 text-sm font-semibold flex items-center justify-end ${
                  r.change >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {r.change >= 0 ? (
                  <ChevronUp className="mr-1 h-4 w-4" />
                ) : (
                  <ChevronDown className="mr-1 h-4 w-4" />
                )}
                {Math.abs(r.change).toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
