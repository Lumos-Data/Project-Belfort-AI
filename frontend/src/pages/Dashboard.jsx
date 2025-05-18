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
      {balance && balance.invested_amount?.map((i, _key) => (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PerformanceChart
            symbol={i?.product_id || "AAPL"}
          />
          {_key === 0 && (<PortfolioPieChart />)}
          {_key === 1 && (<StockList />)}
          {_key === 2 && (<RecentTransactions count={5} />)}
        </section>
      ))}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      </section>
      <section style={{display:'none'}}>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">Market News</h2>
          <ul className="space-y-3">
            {news.map((item) => (
              <li key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  {item.title}
                </a>
                <p className="text-sm text-gray-700">{item.description}</p>
                <p className="text-xs text-gray-500">
                  {item.source} &bull;{" "}
                  {new Date(item.date).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
