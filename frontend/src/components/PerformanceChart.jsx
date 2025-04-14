import "../styles/index.css";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { time: "9AM", price: 150 },
  { time: "10AM", price: 152 },
  { time: "11AM", price: 153 },
  { time: "12AM", price: 149 },
  { time: "1PM", price: 155 },
];

function PerformanceChart() {
  return (
    <div class="bg-white rounded-xl shadow-md p-6 w-full">
      <h2 class="text-2xl font-semibold mb-2">Stock Performance</h2>
      <div class="flex items-center mb-4 text-green-500 space-x-2">
        <span class="font-bold">AAPL</span>
        <span>↑ +3.2% Today</span>
      </div>
      <div class="bg-gray-50 p-4 rounded-lg">
        <LineChart width={500} height={200} data={data}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#10b981" />
        </LineChart>
      </div>
    </div>
  );
}

export default PerformanceChart;
