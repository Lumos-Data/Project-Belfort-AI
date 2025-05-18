import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { LogIn } from "lucide-react";

const Login = () => {
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [loading, user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-2xl shadow-lg text-white">
        <h1 className="mb-6 text-center text-2xl font-bold text-blue-400">
          Belfort AI
        </h1>
        <p className="mb-6 text-center text-gray-300">
          Your AI-powered trading assistant
        </p>
        <button
          onClick={() => login()}
          disabled={loading}
          className="w-full flex items-center justify-center rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? (
            "Initializing..."
          ) : (
            <>
              <LogIn className="mr-2 h-5 w-5" />
              <span>Log in with Keycloak</span>
            </>
          )}
        </button>
        <p className="mt-6 text-center text-sm text-gray-400">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-400 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
