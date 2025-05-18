import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import "./styles/App.css";
import SideNavBar from "./components/SideNavBar";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import ChatPage from "./pages/ChatPage";
import ProtectedRoute from "./components/ProtectedRoute";
import useAuth from "./hooks/useAuth";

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
    <div className="flex h-screen">
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Protected routes with sidebar layout */}
          <Route element={<ProtectedRoute />}>
            <Route
              element={
                <>
                  <SideNavBar />
                  <main className="ml-0 md:ml-64 flex-1 overflow-auto">
                    <Outlet />
                  </main>
                </>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route
                path="/portfolio"
                element={<div className="p-6">Portfolio Page</div>}
              />
              <Route
                path="/stocks/:symbol"
                element={<div className="p-6">Stock Details</div>}
              />
              <Route
                path="/settings"
                element={<div className="p-6">Settings Page</div>}
              />
            </Route>
          </Route>

          {/* Catch all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
