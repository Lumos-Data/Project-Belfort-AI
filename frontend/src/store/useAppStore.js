// src/store/useAppStore.js
import { create } from "zustand";
import api from "../api";

const useAppStore = create((set) => ({
  user: null,
  accessToken: null,
  products: [],
  balance: null,
  transactions: [],
  news: [],
  portfolioHistory: [],
  loading: false,
  error: null,
  
  login: async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      set({ accessToken: res.data.access_token });
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  },

  fetchProducts: async (sector = null) => {
    set({ loading: true, error: null });
    try {
      const url = sector ? `/products?sector=${encodeURIComponent(sector)}` : "/products";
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

  fetchProductHistory: async (productId, fromDate, toDate, step = '1d') => {
    set({ loading: true, error: null });
    try {
      const params = new URLSearchParams();
      if (fromDate) params.append('from', fromDate);
      if (toDate) params.append('to', toDate);
      if (step) params.append('step', step);
      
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
      const res = await api.post(`/transactions/buy/${symbol}`, { nrOfItems: quantity });
      useAppStore.getState().fetchBalance();
      useAppStore.getState().fetchTransactions();
      return res.data;
    } catch (err) {
      console.error("Failed to buy stock:", err);
      set({ error: "Could not complete purchase" });
      throw err;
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
      return res.data;
    } catch (err) {
      console.error("Failed to sell stock:", err);
      set({ error: "Could not complete sale" });
      throw err;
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

  fetchNews: async () => {
    try {
      //const res = await api.get("/market/news");
      set({ news: [ ] });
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
        fromDate = date.toISOString().split('T')[0];
      }
      if (!toDate) {
        toDate = new Date().toISOString().split('T')[0];
      }
      
      const res = await api.get(`/transactions/portfolio/historic?from_date=${fromDate}&to_date=${toDate}`);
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
}));

export default useAppStore;
