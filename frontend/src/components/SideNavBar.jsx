import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  Search,
  MessageSquare,
  Settings,
  User,
  PanelLeftClose,
  PanelLeft,
  BarChart,
  LogOut,
} from "lucide-react";
import useAppStore from "../store/useAppStore";
import useAuth from "../hooks/useAuth";

const navItems = [
  { name: "Dashboard", to: "/dashboard", icon: Home },
  { name: "Stock Search", to: "/stocks", icon: Search },
  { name: "Portfolio", to: "/portfolio", icon: BarChart },
  { name: "Chat", to: "/chat", icon: MessageSquare },
  { name: "Settings", to: "/settings", icon: Settings },
];

export default function SideNavBar() {
  const [isOpen, setIsOpen] = useState(true);
  const { logout, user } = useAuth();
  const { balance } = useAppStore();

  return (
    <>
      {/* Open button when sidebar is hidden */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open Sidebar"
          className="fixed top-4 left-4 z-50 p-2 rounded bg-gray-800 opacity-50 hover:opacity-100 text-gray-100"
        >
          <PanelLeft className="h-6 w-6" />
        </button>
      )}

      {/* Sidebar navigation */}
      <nav
        className={`fixed top-0 left-0 h-screen bg-gray-900 text-gray-100 shadow-lg transition-all duration-300 overflow-hidden z-10 ${
          isOpen ? "w-64" : "w-0"
        }`}
      >
        {/* Header with close button */}
        <div className="flex items-center justify-between h-16 border-b border-gray-700 px-4">
          <span className="text-2xl font-bold tracking-wide text-blue-400">
            Belfort AI
          </span>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close Sidebar"
            className="rounded bg-gray-800 opacity-50 hover:opacity-100 text-gray-100"
          >
            <PanelLeftClose className="h-6 w-6" />
          </button>
        </div>

        {/* User profile */}
        {user && (
          <div className="py-4 px-4 border-b border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-800 p-2 rounded-full">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-white truncate max-w-[160px]">
                  {user.preferred_username || user.sub}
                </p>
                <p className="text-sm text-gray-400">
                  Balance: $
                  {typeof balance === "number" ? balance.toFixed(2) : "0.00"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation items */}
        <ul className="mt-4">
          {navItems.map(({ name, to, icon: Icon }) => (
            <li key={name}>
              <NavLink
                to={to}
                end={to === "/dashboard"}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 text-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <Icon className="mr-3 h-6 w-6" />
                <span>{name}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Logout button */}
        <div className="absolute bottom-0 w-full border-t border-gray-700 p-4">
          <button
            onClick={logout}
            className="flex items-center px-4 py-2 text-lg text-gray-400 hover:bg-gray-800 hover:text-white rounded w-full transition-colors duration-200"
          >
            <LogOut className="mr-3 h-6 w-6" />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </>
  );
}
