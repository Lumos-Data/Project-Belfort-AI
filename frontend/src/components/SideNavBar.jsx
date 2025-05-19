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
} from "lucide-react";

const navItems = [
  { name: "Dashboard", to: "/", icon: Home },
  { name: "Stocks", to: "/stocks", icon: Search },
  { name: "Chat", to: "/chat", icon: MessageSquare },
  { name: "Account", to: "/account", icon: User },
];

export default function SideNavBar() {
  const [isOpen, setIsOpen] = useState(true);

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
        className={`fixed top-0 left-0 h-screen bg-gray-900 text-gray-100 shadow-lg transition-all duration-300 overflow-hidden ${
          isOpen ? "w-64" : "w-0"
        }`}
      >
        {/* Header with close button */}
        <div className="flex items-center justify-between h-16 border-b border-gray-700 px-4">
          <span className="text-2xl font-bold tracking-wide text-lumos">
            Belfort AI
          </span>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close Sidebar"
            className=" rounded bg-gray-800 opacity-50 hover:opacity-100 text-gray-100"
          >
            <PanelLeftClose className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation items */}
        <ul className="mt-4">
          {Array.isArray(navItems) &&
            navItems.map(({ name, to, icon: Icon }) => (
              <li key={name}>
                <NavLink
                  to={to}
                  end={to === "/"}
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
      </nav>
    </>
  );
}
