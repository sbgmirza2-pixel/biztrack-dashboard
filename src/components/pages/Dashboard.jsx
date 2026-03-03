// src/components/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import StatCard from "../StatCard";
import { getData } from "../utils/LocalStorage";

const Dashboard = () => {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const storedSales = getData("sales") || [];
    setSales(storedSales);
  }, []);

  // Calculations
  const totalSales = sales.reduce((sum, s) => sum + Number(s.total), 0);

  const totalProductsSold = sales.reduce(
    (sum, s) => sum + Number(s.quantity),
    0
  );

  const totalCategories = new Set(
    sales.map((s) => s.productCategory)
  ).size;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Sales Amount" value={totalSales} />
        <StatCard title="Total Products Sold" value={totalProductsSold} />
        <StatCard title="Total Categories" value={totalCategories} />
      </div>
    </div>
  );
};

export default Dashboard;