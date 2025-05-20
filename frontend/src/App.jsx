import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/App.css";
import SideNavBar from "./components/SideNavBar";
import Dashboard from "./pages/Dashboard";
import StocksPage from "./pages/StocksPage";
import AccountPage from "./pages/AccountPage";
import Login from "./pages/Login";
import ChatPage from "./pages/ChatPage";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from "react-hot-toast";
import useAuth from "./hooks/useAuth";
import ChatPage from "./pages/ChatPage";

function App() {
  const { loading } = useAuth();

  // Show loading screen while Keycloak initializes
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="flex">
      <BrowserRouter>
        <SideNavBar />
        <main className="ml-60 p-4 w-full">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/portfolio" element={<div>Portfolio Page</div>} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/stocks" element={<StocksPage />} />
              <Route path="/stocks/:symbol" element={<StocksPage />} />
            </Route>

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Toaster position="top-right" reverseOrder={false} />
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
