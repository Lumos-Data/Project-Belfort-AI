// src/pages/Register.jsx
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from "../hooks/useAuth";
import { UserPlus } from "lucide-react";

const Register = () => {
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to dashboard if already authenticated
    if (!loading && user) {
      navigate("/dashboard");
    }
  }, [loading, user, navigate]);

  // Direct users to Keycloak's registration page
  const handleRegister = () => {
    // We can redirect to Keycloak's registration page or use login()
    // which will show both login and register options in Keycloak
    const keycloakBaseUrl = import.meta.env.VITE_KEYCLOAK_URL || window.location.origin.replace(/:\d+$/, ":8080");
    window.location.href = `${keycloakBaseUrl}/realms/belfort-agent/protocol/openid-connect/registrations?client_id=frontend&response_type=code&redirect_uri=${encodeURIComponent(window.location.origin + '/dashboard')}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-2xl shadow-lg text-white">
        <h1 className="mb-6 text-center text-2xl font-bold text-blue-400">
          Join Belfort AI
        </h1>
        <p className="mb-6 text-center text-gray-300">
          Create an account to start trading with AI assistance
        </p>
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full flex items-center justify-center rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? (
            "Initializing..."
          ) : (
            <>
              <UserPlus className="mr-2 h-5 w-5" />
              <span>Register with Keycloak</span>
            </>
          )}
        </button>
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
