import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    "Dashboard",
    "Customers",
    "Products",
    "Sales",
    "Expenses",
    "Reports",
  ];

  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-10">
        BizTrack
      </h1>

      {/* Menu */}
<nav className="space-y-2">
  <Link to="/" className="block p-3 rounded-lg hover:bg-gray-800">Dashboard</Link>
  <Link to="/customers" className="block p-3 rounded-lg hover:bg-gray-800">Customers</Link>
  <Link to="/products" className="block p-3 rounded-lg hover:bg-gray-800">Products</Link>
  <Link to="/sales" className="block p-3 rounded-lg hover:bg-gray-800">Sales</Link>
  <Link to="/expenses" className="block p-3 rounded-lg hover:bg-gray-800">Expenses</Link>
  <Link to="/reports" className="block p-3 rounded-lg hover:bg-gray-800">Reports</Link>
</nav>

    </div>
  );
};

export default Sidebar;