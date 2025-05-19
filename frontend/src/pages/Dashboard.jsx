// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import "../styles/index.css";
import useAppStore from "../store/useAppStore";

import PortfolioStats from "../components/PortfolioStats";
import PerformanceChart from "../components/PerformanceChart";
import PortfolioPieChart from "../components/PortfolioPieChart";
import StockList from "../components/StockList";
import RecentTransactions from "../components/Transactions";
import PortfolioHistoryChart from "../components/PortfolioHistoryChart";
import { StockComparisonChart } from "../components/StockPerformanceChart";
import PortfolioAllocationChart from "../components/PortfolioAllocationChart";
import StockMetrics from "../components/StockMetrics";
import api from "../api";

export default function Dashboard() {
  const {
    balance,
    fetchBalance,
    fetchProducts,
    fetchTransactions,
    fetchPortfolioHistory,
  } = useAppStore();

  const [view, setView] = useState("overview"); // "overview" or "historical"

  useEffect(() => {
    console.log("📈 Dashboard mount: fetching portfolio data");

    const run = async () => {
      try {
        console.log("🔄 Fetching balance");
        await fetchBalance();
        console.log("✅ Balance fetched");

        console.log("🔄 Fetching products");
        await fetchProducts();
        console.log("✅ Products fetched");

        console.log("🔄 Fetching transactions");
        await fetchTransactions();
        console.log("✅ Transactions fetched");

        const toDate = new Date().toISOString().split("T")[0];
        const fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 30);
        const fromDateStr = fromDate.toISOString().split("T")[0];

        console.log(
          `📊 Fetching portfolio history from ${fromDateStr} to ${toDate}`
        );
        await fetchPortfolioHistory(fromDateStr, toDate);
        console.log("✅ Portfolio history fetched");
      } catch (err) {
        console.error("❌ Error during dashboard data load", err);
      }
    };

    run();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setView("overview")}
            className={`px-4 py-2 rounded-md ${
              view === "overview"
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setView("historical")}
            className={`px-4 py-2 rounded-md ${
              view === "historical"
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            🚀 Historical Analytics View
          </button>
        </div>
      </div>

      <section>
        <PortfolioStats />
      </section>

      {view === "overview" ? (
        // Current overview layout
        <>
          {Array.isArray(balance?.invested_amount) &&
            balance.invested_amount.map((i, index) => (
              <section
                key={i?.product_id ?? index}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                <PerformanceChart symbol={i?.product_id ?? "AAPL"} />
                {index === 0 && <PortfolioPieChart />}
                {index === 1 && <StockList />}
                {index === 2 && <RecentTransactions count={5} />}
              </section>
            ))}
        </>
      ) : (
        // Historical data view
        <>
          <section className="mb-6">
            <PortfolioHistoryChart />
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <StockComparisonChart />
            <PortfolioAllocationChart />
          </section>

          <section className="mb-6">
            <StockMetrics />
          </section>

          <section>
            <RecentTransactions count={10} />
          </section>
        </>
      )}
    </div>
  );
}
