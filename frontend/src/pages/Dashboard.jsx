import React, { useEffect } from "react";
import "../styles/index.css";
import useAppStore from "../store/useAppStore";

import PortfolioStats from "../components/PortfolioStats";
import PerformanceChart from "../components/PerformanceChart";
import PortfolioPieChart from "../components/PortfolioPieChart";
import StockList from "../components/StockList";
import RecentTransactions from "../components/Transactions";
import api from "../api";

export default function Dashboard() {
  const { loading, portfolio, error } = useAppStore();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/auth/verify");
        console.log("User ID:", res.data.user_id);
      } catch (err) {
        console.error("Verification failed", err);
      }
    };

    fetchUser();
  }, []);
  /*
  useEffect(() => {
    // Load all required data for the dashboard
    const loadDashboardData = async () => {
      try {
        await Promise.all([
          fetchUserProfile(),
          fetchProducts(),
          fetchTransactions(),
          fetchPortfolio()
        ]);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      }
    };

    loadDashboardData();
  }, [fetchUserProfile, fetchProducts, fetchTransactions, fetchPortfolio]);
*/
  // Get featured stock symbol from portfolio if available
  const featuredSymbol = portfolio?.holdings?.[0]?.symbol || "AAPL";

  // Show loading state
  if (loading.user || loading.products || loading.transactions) {
    return (
      <div className="p-6 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="p-6 text-red-600">
        <h1 className="text-3xl font-bold mb-4">Error</h1>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <section>
        <PortfolioStats />
      </section>
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart symbol={featuredSymbol} />
        <PortfolioPieChart />
      </section>
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <StockList />
        <RecentTransactions count={5} />
      </section>
    </div>
  );
}
