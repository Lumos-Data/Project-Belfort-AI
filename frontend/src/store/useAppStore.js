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
}));

export default useAppStore;
