import "../styles/index.css";
import PerformanceChart from "../components/PerformanceChart";
import PortfolioPieChart from "../components/PortfolioPieChart";
import PortfolioStats from "../components/PortfolioStats";
import StockList from "../components/StockList";

function Dashboard() {
  const sampleData = [
    { name: "AAPL", value: 172.43, percentOfAssets: 25.4, change: 1.27 },
    { name: "SPY", value: 450.12, percentOfAssets: 60.2, change: -0.32 },
    // Add more tickers as needed
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="mb-6">
        <PortfolioStats />
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <PerformanceChart />
        <PortfolioPieChart />
      </div>

      {/* Stock list section */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="text-2xl font-semibold mb-4">Holdings</h2>
        <StockList data={sampleData} />
      </div>
    </div>
  );
}

export default Dashboard;
