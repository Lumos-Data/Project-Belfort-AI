// src/components/RecentTransactions.jsx
import React from "react";
import useAppStore from "../store/useAppStore";
import Card from "./Card";

export default function RecentTransactions({ count = 5 }) {
  const { transactions } = useAppStore();
  const recent = transactions.slice(-count).reverse();

  return (
    <Card className="overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Recent Transactions
      </h2>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {["Type", "Qty", "Symbol", "Price", "Date"].map((h, i) => (
              <th
                key={i}
                className="px-4 py-2 text-sm font-medium text-gray-600 uppercase text-left"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {recent.map((tx, i) => (
            <tr
              key={tx.id}
              className={`${
                i % 2 === 0 ? "bg-white" : "bg-gray-50"
              } hover:bg-gray-100 transition-colors`}
            >
              <td className="px-4 py-2 text-sm font-medium text-gray-800">
                {tx.type}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700 text-right">
                {tx.quantity}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700">
                {tx.product_id}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700 text-right">
                ${tx.total_amount.toFixed(2)}
              </td>
              <td className="px-4 py-2 text-sm text-gray-600">
                {new Date(tx.timestamp).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
