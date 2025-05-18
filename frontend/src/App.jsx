import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/App.css";
import SideNavBar from "./components/SideNavBar";
import Dashboard from "./pages/Dashboard";
import StocksPage from "./pages/StocksPage";
import AccountPage from "./pages/AccountPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from 'react-hot-toast';

function App() {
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
              <Route path="/chat" element={<div>Chat Page</div>} />
              <Route path="/portfolio" element={<div>Portfolio Page</div>} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/stocks" element={<StocksPage />} />
              <Route
                path="/stocks/:symbol"
                element={<StocksPage />}
              />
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
