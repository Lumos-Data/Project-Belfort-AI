import React, { useState, useEffect } from "react";
import { Search, Filter, X } from "lucide-react";
import useAppStore from "../store/useAppStore";
import Card from "../components/Card";
import StockPerformanceChart from "../components/StockPerformanceChart";
import "../styles/index.css";

export default function StocksPage() {
  const { products, fetchProducts } = useAppStore();
  const [selectedStock, setSelectedStock] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSector, setSelectedSector] = useState("");
  const [stockHistory, setStockHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [transactionType, setTransactionType] = useState("");

  const sectors = React.useMemo(() => {
    const sectorSet = new Set();
    products.forEach((product) => {
      if (product.sector) {
        sectorSet.add(product.sector);
      }
    });
    return Array.from(sectorSet).sort();
  }, [products]);

  useEffect(() => {
    fetchProducts().catch(console.error);
  }, [fetchProducts]);

  const filteredProducts = React.useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        searchTerm === "" ||
        product.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description &&
          product.description.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesSector =
        selectedSector === "" || product.sector === selectedSector;

      return matchesSearch && matchesSector;
    });
  }, [products, searchTerm, selectedSector]);

  const formatMarketCap = (value) => {
    if (!value) return "N/A";
    if (value >= 1e12) {
      return `$${(value / 1e12).toFixed(2)}T`;
    } else if (value >= 1e9) {
      return `$${(value / 1e9).toFixed(2)}B`;
    } else if (value >= 1e6) {
      return `$${(value / 1e6).toFixed(2)}M`;
    }
    return `$${value.toFixed(2)}`;
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(value);
  };

  const fetchStockHistory = async (stockId) => {
    setLoading(true);
    try {
      const { fetchProductHistory } = useAppStore.getState();
      const toDate = new Date();
      const fromDate = new Date();
      fromDate.setMonth(fromDate.getMonth() - 3); 

      const history = await fetchProductHistory(
        stockId,
        fromDate.toISOString(),
        toDate.toISOString()
      );
      setStockHistory(history.history || []);
    } catch (error) {
      console.error("Failed to fetch stock history:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStockSelect = (stock) => {
    setSelectedStock(stock);
    fetchStockHistory(stock.id);
  };

  const handleBuyStock = async () => {
    if (!selectedStock || quantity <= 0) return;
    setTransactionType("buy");
    setShowConsentModal(true);
  };

  const handleSellStock = async () => {
    if (!selectedStock || quantity <= 0) return;
    setTransactionType("sell");
    setShowConsentModal(true);
  };
  
  const executeTransaction = async () => {
    try {
      if (transactionType === "buy") {
        const { buyStock } = useAppStore.getState();
        await buyStock(selectedStock.symbol, quantity);
      } else if (transactionType === "sell") {
        const { sellStock } = useAppStore.getState();
        await sellStock(selectedStock.symbol, quantity);
      }
      fetchProducts();
      setShowConsentModal(false);
    } catch (error) {
      console.error(`Failed to ${transactionType} stock:`, error);
      alert(`Failed to ${transactionType} stock: ${error.message || 'Unknown error'}`);
      setShowConsentModal(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      {showConsentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                Confirm {transactionType === "buy" ? "Purchase" : "Sale"}
              </h2>
              <button 
                onClick={() => setShowConsentModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="border-t border-b border-gray-200 py-4 my-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Company</p>
                  <p className="font-semibold">{selectedStock?.company_name} ({selectedStock?.symbol})</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Price per share</p>
                  <p className="font-semibold">{formatCurrency(selectedStock?.current_price)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quantity</p>
                  <p className="font-semibold">{quantity}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total amount</p>
                  <p className="font-semibold">{formatCurrency(selectedStock?.current_price * quantity)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Taxes</p>
                  <p className="font-semibold">0%</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h3 className="font-medium mb-2">Terms and Conditions</h3>
                <div className="text-sm text-gray-700 h-40 overflow-y-auto p-2 border border-gray-200 rounded bg-white">
                  <p className="mb-2">By proceeding with this transaction, you acknowledge and agree to the following:</p>
                  <ol className="list-decimal pl-5 space-y-2">
                    <li>This transaction is final and cannot be reversed once confirmed.</li>
                    <li>You understand the risks associated with stock market investments, including the potential for loss of principal.</li>
                    <li>The price shown is current as of this moment and may fluctuate before the transaction is completed.</li>
                    <li>No taxes will be charged on this transaction (0% tax rate).</li>
                    <li>This transaction is subject to availability and market conditions.</li>
                    <li>You have conducted your own research and due diligence regarding this investment.</li>
                    <li>This platform does not provide investment advice, and this transaction is executed solely based on your decision.</li>
                    <li>All applicable market rules and regulations apply to this transaction.</li>
                  </ol>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowConsentModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={executeTransaction}
                className={`px-4 py-2 rounded-md text-white font-medium ${
                  transactionType === "buy" 
                    ? "bg-green-600 hover:bg-green-700" 
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {transactionType === "buy" ? "Confirm Purchase" : "Confirm Sale"}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Stocks</h1>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Search stocks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="h-5 w-5 text-gray-400" />
          </div>
          <select
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
          >
            <option value="">All Sectors</option>
            {sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stock List */}
        <div className="lg:col-span-1">
          <Card className="overflow-hidden">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Available Stocks
            </h2>
            <div className="overflow-y-auto max-h-[calc(100vh-300px)]">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase">
                      Symbol
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase">
                      Company
                    </th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600 uppercase">
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      onClick={() => handleStockSelect(product)}
                      className={`hover:bg-gray-100 cursor-pointer transition-colors ${
                        selectedStock?.id === product.id
                          ? "bg-indigo-50"
                          : "bg-white"
                      }`}
                    >
                      <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                        {product.symbol}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-700">
                        {product.company_name}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 text-right">
                        {formatCurrency(product.current_price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {selectedStock ? (
            <>
              <Card className="mb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedStock.company_name} ({selectedStock.symbol})
                    </h2>
                    <p className="text-xl font-semibold text-indigo-600 mt-1">
                      {formatCurrency(selectedStock.current_price)}
                    </p>
                    <div className="flex gap-4 mt-2 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Sector:</span>{" "}
                        {selectedStock.sector || "N/A"}
                      </div>
                      <div>
                        <span className="font-medium">Market Cap:</span>{" "}
                        {formatMarketCap(selectedStock.market_cap)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="flex border border-gray-300 rounded-md">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                        className="w-12 text-center border-x border-gray-300 focus:outline-none"
                      />
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={handleBuyStock}
                      className="px-4 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition-colors"
                    >
                      Buy
                    </button>
                    <button
                      onClick={handleSellStock}
                      className="px-4 py-2 bg-red-600 text-white font-medium rounded-md hover:bg-red-700 transition-colors"
                    >
                      Sell
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="font-medium text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-700 text-sm">
                    {selectedStock.description || "No description available."}
                  </p>
                </div>
              </Card>

              <Card>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">
                  Price History
                </h3>
                <div className="h-80">
                  {loading ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                  ) : stockHistory.length > 0 ? (
                    <StockPerformanceChart 
                      data={stockHistory.map(item => ({
                        date: new Date(item.timestamp).toLocaleDateString(),
                        price: item.price
                      }))}
                      symbol={selectedStock.symbol}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                      No historical data available
                    </div>
                  )}
                </div>
              </Card>
            </>
          ) : (
            <Card className="flex items-center justify-center h-80">
              <div className="text-center">
                <h3 className="text-xl font-medium text-gray-700">
                  Select a stock to view details
                </h3>
                <p className="text-gray-500 mt-2">
                  Click on any stock from the list to view details and performance
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}