import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/App.css";
import Dashboard from "./pages/Dashboard";
import SideNavBar from "./components/SideNavBar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from './pages/NotFound';
import ChatPage from "./pages/ChatPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./state/AuthContext";

/*
  Inline components for demonstration purposes.
  In a real application, these would be imported from their respective files.
  
  For example:
  import Home from './components/Home'

  Could consider adding a /pages or /views directory to our directory structure for better organization.

  On the first component I tested a bunch of random tailwind classes to see how they worked.
*/

const Home = () => (
  <div className="flex items-center justify-center text-4xl font-bold text-gray-700 bg-gray-300 w-full h-screen">
    Home Page
  </div>
);
const Portfolio = () => <div>Portfolio Page</div>;
const StockDetails = () => <div>Stock Details Page</div>;

function App() {
  return (
    <div class="flex">
      <BrowserRouter>
        <SideNavBar />
        <main class="ml-60 p-4 w-full">
          <AuthProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/stocks/:symbol" element={<StockDetails />} />
              </Route>

              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
