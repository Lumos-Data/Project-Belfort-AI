// src/components/StockList.jsx
import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import useAppStore from "../store/useAppStore";

export default function StockList() {
  const { balance } = useAppStore();
  const data =
    balance?.invested_amount.map((i) => ({
      name: i.product_id,
      value: i.current_price,
      percentOfAssets:
        balance.invested_amount.reduce(
          (sum, inv) => sum + inv.current_value,
          0
        ) > 0
          ? (i.current_value /
              balance.invested_amount.reduce(
                (sum, inv) => sum + inv.current_value,
                0
              )) *
            100
          : 0,
      change: ((i.current_price - i.purchase_price) / i.purchase_price) * 100,
    })) || [];

  const [sortConfig, setSortConfig] = React.useState({
    key: "change",
    direction: "desc",
  });

  const sortedData = React.useMemo(() => {
    const sortable = [...data];
    sortable.sort(
      (a, b) =>
        (a[sortConfig.key] - b[sortConfig.key]) *
        (sortConfig.direction === "asc" ? 1 : -1)
    );
    return sortable;
  }, [data, sortConfig]);

  const requestSort = (key) => {
    let direction = "desc";
    if (sortConfig.key === key && sortConfig.direction === "desc")
      direction = "asc";
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === "desc" ? (
      <ChevronDown className="inline-block ml-1 h-4 w-4" />
    ) : (
      <ChevronUp className="inline-block ml-1 h-4 w-4" />
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th>Name</th>
            <th className="text-right">Value</th>
            <th className="text-right">% of Assets</th>
            <th
              onClick={() => requestSort("change")}
              className="text-right cursor-pointer"
            >
              Change {getSortIndicator("change")}
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((item) => (
            <tr key={item.name}>
              <td>{item.name}</td>
              <td className="text-right">${item.value.toFixed(2)}</td>
              <td className="text-right">{item.percentOfAssets.toFixed(2)}%</td>
              <td
                className={`text-right font-semibold ${
                  item.change >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {item.change >= 0 ? "+" : ""}
                {item.change.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
