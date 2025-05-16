// src/store/useAppStore.js
import { create } from "zustand";
import api from "../api";

const useAppStore = create((set, get) => ({
  user: null,
  accessToken: null,
  products: [],
  transactions: [],
  loading: false,
  error: null,

  // You must obtain the token from Keycloak via frontend SDK
  setAccessToken: async (token) => {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    set({ accessToken: token, error: null });
    await get().verifyUser();
  },

  // Verify token & get user ID from /auth/verify
  verifyUser: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/auth/verify");
      set({
        user: { id: res.data.user_id },
      });
    } catch (err) {
      console.error("🔥 verifyUser error:", err);
      set({ error: "Invalid token" });
    } finally {
      set({ loading: false });
    }
  },

  // — Products listing (public)
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/products");
      set({ products: res.data });
    } catch (err) {
      console.error("🔥 fetchProducts error:", err);
      set({ error: "Could not load products" });
    } finally {
      set({ loading: false });
    }
  },

  // — Transactions (if backend exists)
  fetchTransactions: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/transactions"); // make sure backend implements it
      set({ transactions: res.data });
    } catch (err) {
      console.error("🔥 fetchTransactions error:", err);
      set({ error: "Could not load transactions" });
    } finally {
      set({ loading: false });
    }
  },
}));

export default useAppStore;
