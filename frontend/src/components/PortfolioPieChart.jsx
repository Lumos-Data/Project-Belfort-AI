import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const portfolioData = [
  { name: "AAPL", value: 4000 },
  { name: "TSLA", value: 3000 },
  { name: "GOOGL", value: 2000 },
  { name: "AMZN", value: 1000 },
];

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"];

function PortfolioPieChart() {
  return (
    <div class="bg-white rounded-xl shadow-md p-6 w-fit">
      <h2 class="text-2xl font-semibold mb-4">Portfolio Allocation</h2>
      <div class="flex justify-center items-center bg-gray-50 p-4 rounded-lg">
        <PieChart width={400} height={250}>
          <Pie
            data={portfolioData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label
          >
            {portfolioData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </div>
    </div>
  );
}

export default PortfolioPieChart;
