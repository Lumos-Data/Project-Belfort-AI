// src/pages/Dashboard.jsx
import React, { useEffect } from "react";
import "../styles/index.css";
import useAppStore from "../store/useAppStore";

import PortfolioStats from "../components/PortfolioStats";
import PerformanceChart from "../components/PerformanceChart";
import PortfolioPieChart from "../components/PortfolioPieChart";
import StockList from "../components/StockList";
import RecentTransactions from "../components/Transactions";

export default function Dashboard() {
  const {
    balance,
    fetchBalance,
    fetchProducts,
    fetchTransactions,
    fetchNews,
    news,
  } = useAppStore();

  useEffect(() => {
    fetchBalance().catch(console.error);
    fetchProducts().catch(console.error);
    fetchTransactions().catch(console.error);
    fetchNews().catch(console.error);
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <section>
        <PortfolioStats />
      </section>
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart
          symbol={balance?.invested_amount?.[0]?.product_id || "AAPL"}
        />
        <PortfolioPieChart />
      </section>
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <StockList />
        <RecentTransactions count={5} />
      </section>
    </div>
  );
}
