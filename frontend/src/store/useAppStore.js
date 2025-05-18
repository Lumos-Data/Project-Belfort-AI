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

  fetchProducts: async () => {
    try {
      const res = await api.get("/products");
      set({ products: res.data });
    } catch (err) {
      console.error(err);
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
