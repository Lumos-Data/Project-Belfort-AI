import "../styles/index.css";
import PerformanceChart from "../components/PerformanceChart";
import PortfolioPieChart from "../components/PortfolioPieChart";
import PortfolioStats from "../components/PortfolioStats";

function Dashboard() {
  return (
    <div class="p-6 bg-gray-100 min-h-screen">
      <h1 class="text-3xl font-bold mb-6">Dashboard</h1>

      <div class="mb-6">
        <PortfolioStats />
      </div>
      <div class="flex flex-col md:flex-row gap-6">
        <PerformanceChart />
        <PortfolioPieChart />

        {/* Add more components here if needed */}
      </div>
    </div>
  );
}

export default Dashboard;
