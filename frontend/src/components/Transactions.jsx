// src/components/RecentTransactions.jsx
import React, { useEffect, useState } from "react";
import { FaArrowUp, FaArrowDown, FaPlusCircle, FaMinusCircle } from 'react-icons/fa';
import useAppStore from "../store/useAppStore";
import Card from "./Card";

export default function RecentTransactions({ count = 10 }) {
  const { transactions } = useAppStore();
  const [recentTx, setRecentTx] = useState();

  useEffect(() => {
    setRecentTx(transactions?.reverse().slice(-count));
  }, [transactions])

  const formatNumber = (num) => {
    const parts = num.toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  const loadAll = () => {
    setRecentTx(transactions.reverse());
  }

  const iconize = (tx_txpe) => {
    switch(tx_txpe) {
      case "sell":
        return (<FaArrowDown className="text-red-500" />);
      case "buy":
        return (<FaArrowUp className="text-green-500" />);
      case "withdraw_minus":
        return (<FaMinusCircle className="text-yellow-500" />);
      case "withdraw_plus":
        return (<FaPlusCircle className="text-blue-500" />);
    }
  }

  const actionize = (tx_txpe) => {
    switch(tx_txpe) {
      case "sell":
        return "Sell";
      case "buy":
        return "Buy";
      case "withdraw_minus":
        return "Withdrawal";
      case "withdraw_plus":
        return "Deposit";
    }
  }

  return (
    <Card className="overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Recent Transactions
      </h2>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {["", "Type", "Qty", "Symbol", "Price", "Date"].map((h, i) => (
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
          {recentTx && recentTx.map((tx, i) => (
            <tr
              key={tx.id}
              className={`${
                i % 2 === 0 ? "bg-white" : "bg-gray-50"
              } hover:bg-gray-100 transition-colors`}
              style={{ color: tx.transaction_type === "sell" ? "red" : "green" }}
            >
              <td>{iconize(tx.transaction_type)}</td>
              <td className="px-4 py-2 text-sm font-medium text-gray-800">
                {actionize(tx.transaction_type)}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700 text-right">
                {tx.quantity}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700">
                {tx.product_name} {tx.product_symbol}
                {(tx.transaction_type === "withdraw_plus" || tx.transaction_type === "withdraw_minus") ? tx?.account?.iban : null}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700 text-right">
                {(tx.transaction_type === "sell" || tx.transaction_type === "buy") && `$${formatNumber(tx.total_amount)}`}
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
      <button
        type="submit"
        disabled={transactions?.length === 0 || transactions?.length === recentTx?.length}
        className="mt-10 w-full rounded-lg bg-blue-900 py-2 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
        onClick={loadAll}>Load all transactions</button>
    </Card>
  );
}
