import React, { useMemo } from "react";
import useAppStore from "../store/useAppStore";
import Card from "./Card";

export default function StockMetrics() {
  const { portfolioHistory } = useAppStore();

  const latestMetrics = useMemo(() => {
    if (!Array.isArray(portfolioHistory) || portfolioHistory.length === 0)
      return [];

    const latestSnapshot = portfolioHistory[portfolioHistory.length - 1];
    const items = latestSnapshot?.portfolio?.items;

    if (!Array.isArray(items)) return [];

    return items.map((stock) => ({
      symbol: stock?.symbol ?? "",
      name: stock?.company_name ?? "Unknown",
      quantity: stock?.quantity ?? 0,
      avgPurchasePrice: stock?.avg_purchase_price ?? 0,
      currentPrice: stock?.current_price ?? 0,
      currentValue: stock?.current_value ?? 0,
      profitLoss: stock?.profit_loss ?? 0,
      profitLossPercent: stock?.profit_loss_percent ?? 0,
    }));
  }, [portfolioHistory]);

  const portfolioPerformance = useMemo(() => {
    if (!portfolioHistory || portfolioHistory.length === 0)
      return { profitLoss: 0, profitLossPercent: 0 };

    const latestSnapshot = portfolioHistory[portfolioHistory.length - 1];

    const totalProfitLoss = latestSnapshot.portfolio.items.reduce(
      (sum, stock) => sum + stock.profit_loss,
      0
    );

    const totalValue = latestSnapshot.portfolio.items.reduce(
      (sum, stock) => sum + stock.current_value,
      0
    );

    const weightedProfitLossPercent = latestSnapshot.portfolio.items.reduce(
      (sum, stock) =>
        sum + stock.profit_loss_percent * (stock.current_value / totalValue),
      0
    );

    return {
      profitLoss: totalProfitLoss,
      profitLossPercent: weightedProfitLossPercent,
    };
  }, [portfolioHistory]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(value);
  };

  const formatPercentage = (value) => {
    return value.toFixed(2) + "%";
  };

  return (
    <Card>
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Stock Performance
      </h2>

      <div className="mb-4 p-4 rounded-lg bg-gray-50">
        <div className="text-lg font-medium">Overall Portfolio Performance</div>
        <div className="flex items-center mt-2">
          <div
            className={`text-xl font-semibold ${
              portfolioPerformance.profitLoss >= 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {portfolioPerformance.profitLoss >= 0 ? "↑" : "↓"}{" "}
            {formatCurrency(Math.abs(portfolioPerformance.profitLoss))} (
            {formatPercentage(Math.abs(portfolioPerformance.profitLossPercent))}
            )
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-2 font-medium text-gray-600">Symbol</th>
              <th className="px-4 py-2 font-medium text-gray-600">Quantity</th>
              <th className="px-4 py-2 font-medium text-gray-600">
                Avg. Price
              </th>
              <th className="px-4 py-2 font-medium text-gray-600">
                Current Price
              </th>
              <th className="px-4 py-2 font-medium text-gray-600">Value</th>
              <th className="px-4 py-2 font-medium text-gray-600">
                Profit/Loss
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {latestMetrics.map((stock) => (
              <tr key={stock.symbol} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="font-medium">{stock.symbol}</div>
                  <div className="text-xs text-gray-500">{stock.name}</div>
                </td>
                <td className="px-4 py-3">{stock.quantity}</td>
                <td className="px-4 py-3">
                  {formatCurrency(stock.avgPurchasePrice)}
                </td>
                <td className="px-4 py-3">
                  {formatCurrency(stock.currentPrice)}
                </td>
                <td className="px-4 py-3">
                  {formatCurrency(stock.currentValue)}
                </td>
                <td className="px-4 py-3">
                  <div
                    className={`flex items-center ${
                      stock.profitLoss >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {stock.profitLoss >= 0 ? "↑" : "↓"}{" "}
                    {formatCurrency(Math.abs(stock.profitLoss))}
                    <span className="ml-1">
                      ({formatPercentage(Math.abs(stock.profitLossPercent))})
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
