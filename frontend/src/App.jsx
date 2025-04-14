import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/App.css";
import Dashboard from "./pages/Dashboard";
import SideNavBar from "./components/SideNavBar";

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
const Chat = () => <div>Chat Page</div>;
const Portfolio = () => <div>Portfolio Page</div>;
const StockDetails = () => <div>Stock Details Page</div>;

function App() {
  return (
    <div className="flex">
      <BrowserRouter>
        <SideNavBar />
        <main className="ml-60 p-4 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/stocks/:symbol" element={<StockDetails />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
