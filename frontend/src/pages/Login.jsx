// src/pages/Login.jsx
import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../state/AuthContext"; // ← no “.jsx” here

const Login = () => {
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // once Keycloak finishes initializing and we have a user, redirect
    if (!loading && user) {
      navigate("/dashboard");
    }
  }, [loading, user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold text-blue-900">
          Log In
        </h1>
        <button
          onClick={login}
          disabled={loading}
          className="w-full rounded-lg bg-blue-900 py-2 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
        >
          {loading ? "Initializing..." : "Log in with Keycloak"}
        </button>
        <p className="mt-6 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-900 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
