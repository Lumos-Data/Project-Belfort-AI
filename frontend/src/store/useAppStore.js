// src/store/useAppStore.js
import { create } from "zustand";
import API from "../api.js";

// Store implementation
const useAppStore = create((set, get) => ({
  // State
  user: null,
  products: [],
  productDetails: {},
  portfolio: null,
  transactions: [],
  balance: 0,
  loading: {
    user: false,
    products: false,
    transactions: false,
    portfolio: false,
  },
  error: null,

  // Set Keycloak token
  setToken: (token) => {
    if (token) {
      API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete API.defaults.headers.common["Authorization"];
    }
  },

  // Fetch user profile - using auth/verify endpoint
  fetchUserProfile: async () => {
    set((state) => ({
      loading: { ...state.loading, user: true },
      error: null,
    }));
    try {
      const response = await API.get("/auth/verify");
      set((state) => ({
        user: response.data,
        balance: response.data.balance || 0,
        loading: { ...state.loading, user: false },
      }));
      return response.data;
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
      set((state) => ({
        error: "Failed to load user profile",
        loading: { ...state.loading, user: false },
      }));
    }
  },

  // Fetch all products (stocks)
  fetchProducts: async (sector = null) => {
    set((state) => ({
      loading: { ...state.loading, products: true },
      error: null,
    }));
    try {
      const url = sector ? `/products?sector=${sector}` : "/products";
      const response = await API.get(url);
      set((state) => ({
        products: response.data,
        loading: { ...state.loading, products: false },
      }));
      return response.data;
    } catch (error) {
      console.error("Failed to fetch products:", error);
      set((state) => ({
        error: "Failed to load products",
        loading: { ...state.loading, products: false },
      }));
    }
  },

  // Fetch product details - uses /products/{product_id} with optional from, to, step params
  fetchProductDetails: async (productId, from, to, step = "1d") => {
    set({ error: null });
    try {
      // Convert symbol to numeric ID if needed
      const numericId = typeof productId === 'string' && isNaN(parseInt(productId)) 
        ? get().products.find(p => p.symbol === productId)?.id 
        : productId;
        
      if (!numericId) {
        console.error(`Could not find product ID for: ${productId}`);
        set({ error: `Product not found: ${productId}` });
        return null;
      }
      
      let url = `/products/${numericId}`;
      const params = new URLSearchParams();
      if (from) params.append("from", from);
      if (to) params.append("to", to);
      if (step) params.append("step", step || "1d");

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const response = await API.get(url);
      set((state) => ({
        productDetails: {
          ...state.productDetails,
          [productId]: response.data,
        },
      }));
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch product ${productId} details:`, error);
      set({ error: `Failed to load product details` });
    }
  },

  // Fetch user portfolio - derive from transactions
  fetchPortfolio: async () => {
    set((state) => ({
      loading: { ...state.loading, portfolio: true },
      error: null,
    }));
    try {
      // We'll use the transaction data to derive the portfolio
      const response = await API.get("/transactions/");
      
      // Process transactions to build portfolio
      // This is a simplified implementation that should be customized 
      // based on the actual transaction data structure
      const transactions = response.data;
      const holdings = {}; // Map to track holdings by symbol
      
      transactions.forEach(tx => {
        const symbol = tx.symbol;
        if (!holdings[symbol]) {
          holdings[symbol] = { symbol, quantity: 0, value: 0 };
        }
        
        if (tx.type === 'buy') {
          holdings[symbol].quantity += tx.quantity;
        } else if (tx.type === 'sell') {
          holdings[symbol].quantity -= tx.quantity;
        }
      });
      
      // Convert to array and filter out zero quantities
      const portfolio = {
        holdings: Object.values(holdings).filter(h => h.quantity > 0)
      };
      
      set((state) => ({
        portfolio: portfolio,
        loading: { ...state.loading, portfolio: false },
      }));
      return portfolio;
    } catch (error) {
      console.error("Failed to fetch portfolio:", error);
      set((state) => ({
        error: "Failed to load portfolio",
        loading: { ...state.loading, portfolio: false },
      }));
    }
  },

  // Fetch user transactions
  fetchTransactions: async () => {
    set((state) => ({
      loading: { ...state.loading, transactions: true },
      error: null,
    }));
    try {
      const response = await API.get("/transactions/");
      set((state) => ({
        transactions: response.data,
        loading: { ...state.loading, transactions: false },
      }));
      return response.data;
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
      set((state) => ({
        error: "Failed to load transactions",
        loading: { ...state.loading, transactions: false },
      }));
    }
  },

  // Buy stock
  buyStock: async (symbol, quantity) => {
    set({ error: null });
    try {
      const response = await API.post("/transactions/buy", {
        symbol,
        quantity,
      });
      await get().fetchTransactions();
      await get().fetchPortfolio();
      await get().fetchUserProfile(); // To get updated balance
      return response.data;
    } catch (error) {
      console.error("Failed to buy stock:", error);
      set({
        error: error.response?.data?.message || "Failed to complete purchase",
      });
      throw error;
    }
  },

  // Sell stock
  sellStock: async (symbol, quantity) => {
    set({ error: null });
    try {
      const response = await API.post("/transactions/sell", {
        symbol,
        quantity,
      });
      await get().fetchTransactions();
      await get().fetchPortfolio();
      await get().fetchUserProfile(); // To get updated balance
      return response.data;
    } catch (error) {
      console.error("Failed to sell stock:", error);
      set({
        error: error.response?.data?.message || "Failed to complete sale",
      });
      throw error;
    }
  },

  // Reset state (used for logout)
  resetState: () => {
    set({
      user: null,
      products: [],
      productDetails: {},
      portfolio: null,
      transactions: [],
      balance: 0,
      error: null,
    });
    delete API.defaults.headers.common["Authorization"];
  },
}));

export default useAppStore;
