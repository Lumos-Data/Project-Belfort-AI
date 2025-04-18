function PortfolioStats() {
  const stats = [
    { label: "Heute", value: "+€320", percentage: "+1.2%", trend: "up" },
    { label: "Woche", value: "+€1.220", percentage: "+4.5%", trend: "up" },
    { label: "Monat", value: "+€3.580", percentage: "+8.1%", trend: "up" },
    { label: "Gesamt", value: "+€9.870", percentage: "+21.3%", trend: "up" },
  ];

  return (
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white rounded-xl shadow-md p-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          class="flex flex-col items-start bg-gray-50 rounded-lg p-4"
        >
          <span class="text-gray-500 text-sm">{stat.label}</span>
          <span class="text-xl font-semibold text-gray-800">{stat.value}</span>
          <span
            class={`text-sm font-medium ${
              stat.trend === "up" ? "text-green-500" : "text-red-500"
            }`}
          >
            {stat.percentage}
          </span>
        </div>
      ))}
    </div>
  );
}

export default PortfolioStats;
