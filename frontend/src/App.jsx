import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/App.css";
import SideNavBar from "./components/SideNavBar";
import Dashboard from "./pages/Dashboard";
import StocksPage from "./pages/StocksPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="flex">
      <BrowserRouter>
        <SideNavBar />
        <main className="ml-60 p-4 w-full">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/chat" element={<div>Chat Page</div>} />
              <Route path="/portfolio" element={<div>Portfolio Page</div>} />
              <Route path="/stocks" element={<StocksPage />} />
              <Route
                path="/stocks/:symbol"
                element={<StocksPage />}
              />
            </Route>

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
