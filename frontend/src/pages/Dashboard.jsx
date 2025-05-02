// src/pages/Dashboard.jsx
import "../styles/index.css";
import PerformanceChart from "../components/PerformanceChart";
import PortfolioPieChart from "../components/PortfolioPieChart";
import PortfolioStats from "../components/PortfolioStats";
import StockList from "../components/StockList";
import useAppStore from "../store/useAppStore";
import { useEffect } from "react";

function Dashboard() {
  const {
    balance,
    fetchBalance,
    fetchProducts,
    fetchTransactions,
    transactions,
    fetchNews,
    news,
  } = useAppStore();

  useEffect(() => {
    console.log("🔄 Dashboard useEffect – about to fetch data");
    fetchBalance().catch((err) => console.error("fetchBalance error:", err));
    fetchProducts().catch((err) => console.error("fetchProducts error:", err));
    fetchTransactions().catch((err) =>
      console.error("fetchTransactions error:", err)
    );
    fetchNews().catch((err) => console.error("fetchNews error:", err));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="mb-6">
        <PortfolioStats />
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <PerformanceChart
          symbol={balance?.invested_amount?.[0]?.product_id || "AAPL"}
        />
        <PortfolioPieChart />
      </div>

      {/* Stock list section */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="text-2xl font-semibold mb-4">Holdings</h2>
        <StockList />
      </div>

      {/* Optional: Recent Transactions */}
      <div className="bg-white rounded-lg shadow p-4 mt-6">
        <h2 className="text-2xl font-semibold mb-4">Recent Transactions</h2>
        <ul>
          {transactions
            .slice(-5)
            .reverse()
            .map((tx) => (
              <li key={tx.id} className="text-sm">
                {tx.type} {tx.quantity}×{tx.product_id} @ ${tx.price.toFixed(2)}{" "}
                on {new Date(tx.timestamp).toLocaleDateString()}
              </li>
            ))}
        </ul>
      </div>

      {/* Optional: Market News */}
      <div className="bg-white rounded-lg shadow p-4 mt-6">
        <h2 className="text-2xl font-semibold mb-4">Market News</h2>
        <ul>
          {news.map((item) => (
            <li key={item.id} className="mb-2">
              <strong>{item.title}</strong>: {item.description}{" "}
              <em>
                ({item.source} on {item.date})
              </em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
