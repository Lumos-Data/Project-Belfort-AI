// src/store/useAppStore.js
import { create } from "zustand";
import api from "../api";
import toast from "react-hot-toast";

const notifySuccess = (msg) =>
  toast.success(msg, {
    duration: 10000,
    onClick: (t) => toast.dismiss(t.id),
  });
const notifyError = (msg) =>
  toast.error(msg, {
    duration: 10000,
    onClick: (t) => toast.dismiss(t.id),
  });

const useAppStore = create((set) => ({
  user: null,
  products: [],
  balance: null,
  transactions: [],
  portfolioHistory: [],
  investmentAccount: null,
  loading: false,
  error: null,

  //change to verify

  fetchUserProfile: async () => {
    set((state) => ({
      loading: { ...state.loading, user: true },
      error: null,
    }));
    try {
      const response = await api.get("/auth/verify");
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

  fetchProducts: async (sector = null) => {
    set({ loading: true, error: null });
    try {
      const url = sector
        ? `/products?sector=${encodeURIComponent(sector)}`
        : "/products";
      const res = await api.get(url);
      set({ products: res.data });
      return res.data;
    } catch (err) {
      console.error("Failed to fetch products:", err);
      set({ error: "Could not load products" });
      return [];
    } finally {
      set({ loading: false });
    }
  },

  fetchProductHistory: async (productId, fromDate, toDate, step = "1d") => {
    set({ loading: true, error: null });
    try {
      const params = new URLSearchParams();
      if (fromDate) params.append("from", fromDate);
      if (toDate) params.append("to", toDate);
      if (step) params.append("step", step);

      const url = `/products/${productId}?${params.toString()}`;
      const res = await api.get(url);
      return res.data;
    } catch (err) {
      console.error("Failed to fetch product history:", err);
      set({ error: "Could not load product history" });
      return { history: [] };
    } finally {
      set({ loading: false });
    }
  },

  buyStock: async (symbol, quantity) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post(`/transactions/buy/${symbol}`, {
        nrOfItems: quantity,
      });
      useAppStore.getState().fetchBalance();
      useAppStore.getState().fetchTransactions();
      notifySuccess(
        `Bought ${quantity} stocks of ${symbol}. Old cash amount is $${res?.data?.old_cash_amount}. New cash amount is $${res?.data?.new_cash_amount}`
      );
      return res.data;
    } catch (err) {
      console.error("Failed to buy stock:", err);
      notifyError(`Error: ${err?.response?.data?.error}`);
    } finally {
      set({ loading: false });
    }
  },

  sellStock: async (symbol, quantity) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post(`/transactions/sell/${symbol}`, { quantity });
      useAppStore.getState().fetchBalance();
      useAppStore.getState().fetchTransactions();
      notifySuccess(
        `Sold ${quantity} stocks of ${symbol}. Old cash amount is $${res?.data?.old_cash_amount}. New cash amount is $${res?.data?.new_cash_amount}`
      );
      return res.data;
    } catch (err) {
      console.error("Failed to sell stock:", err);
      notifyError(`Error: ${err?.response?.data?.error}`);
    } finally {
      set({ loading: false });
    }
  },

  fetchBalance: async () => {
    console.log("🛰  store.fetchBalance called");

    set({ loading: true, error: null });
    try {
      const res = await api.get("/transactions/portfolio");
      set({ balance: res.data });
    } catch (err) {
      console.error("fetchBalance failed", err);
      set({ error: "Could not load balance" });
    } finally {
      set({ loading: false });
    }
  },

  fetchTransactions: async () => {
    try {
      const res = await api.get("/transactions");
      set({ transactions: res.data });
    } catch (err) {
      console.error(err);
    }
  },

  fetchPortfolioHistory: async (fromDate, toDate) => {
    set({ loading: true, error: null });
    try {
      // Calculate dates if not provided
      if (!fromDate) {
        const date = new Date();
        date.setDate(date.getDate() - 30); // Default to last 30 days
        fromDate = date.toISOString().split("T")[0];
      }
      if (!toDate) {
        toDate = new Date().toISOString().split("T")[0];
      }

      const res = await api.get(
        `/transactions/portfolio/historic?from_date=${fromDate}&to_date=${toDate}`
      );
      set({ portfolioHistory: res.data });
      return res.data;
    } catch (err) {
      console.error("fetchPortfolioHistory failed", err);
      set({ error: "Could not load portfolio history" });
      return [];
    } finally {
      set({ loading: false });
    }
  },

  fetchInvestmentAccount: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/transactions/investment-account");
      set({ investmentAccount: res.data });
      return res.data;
    } catch (err) {
      console.error("fetchInvestmentAccount failed", err);
      set({ error: "Could not load investment account information" });
      return null;
    } finally {
      set({ loading: false });
    }
  },

  withdrawFunds: async (amount, iban, bic) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/transactions/withdraw", {
        amount,
        iban,
        bic,
      });
      useAppStore.getState().fetchBalance();
      useAppStore.getState().fetchTransactions();
      notifySuccess(
        `Successfully withdrawn $${amount}. New cash amount is $${res?.data?.new_cash_amount}`
      );
      return res.data;
    } catch (err) {
      console.error("withdrawFunds failed", err);
      notifyError(`Error: ${err?.response?.data?.error}`);
      return null;
    } finally {
      set({ loading: false });
    }
  },
}));

export default useAppStore;
