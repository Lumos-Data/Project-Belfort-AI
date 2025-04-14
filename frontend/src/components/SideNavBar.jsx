import { NavLink } from "react-router-dom";
import Dashboard from "../pages/Dashboard";

function SideNavBar() {
  return (
    <nav className="fixed top-0 left-0 h-full w-60 bg-gray-800 text-white p-4 shadow-lg">
      <div className="flex flex-col space-y-4">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-semibold"
              : "text-white hover:text-blue-300"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-semibold"
              : "text-white hover:text-blue-300"
          }
        >
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default SideNavBar;
