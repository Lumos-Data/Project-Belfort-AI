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

export default function Dashboard() {
  const {
    balance,
    fetchBalance,
    fetchProducts,
    fetchTransactions,
    fetchNews,
    fetchPortfolioHistory,
    news,
  } = useAppStore();
  
  const [view, setView] = useState("overview"); // "overview" or "historical"

  useEffect(() => {
    fetchBalance().catch(console.error);
    fetchProducts().catch(console.error);
    fetchTransactions().catch(console.error);
    fetchNews().catch(console.error);
    
    // Fetch historical portfolio data for last 30 days
    const toDate = new Date().toISOString().split('T')[0];
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 30);
    const fromDateStr = fromDate.toISOString().split('T')[0];
    
    fetchPortfolioHistory(fromDateStr, toDate).catch(console.error);
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex space-x-2">
          <button 
            onClick={() => setView("overview")}
            className={`px-4 py-2 rounded-md ${view === "overview" 
              ? "bg-indigo-600 text-white" 
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"}`}
          >
            Overview
          </button>
          <button 
            onClick={() => setView("historical")}
            className={`px-4 py-2 rounded-md ${view === "historical" 
              ? "bg-indigo-600 text-white" 
              : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"}`}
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
          {balance && balance.invested_amount?.map((i, _key) => (
            <section key={_key} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PerformanceChart
                symbol={i?.product_id || "AAPL"}
              />
              {_key === 0 && (<PortfolioPieChart />)}
              {_key === 1 && (<StockList />)}
              {_key === 2 && (<RecentTransactions count={5} />)}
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
