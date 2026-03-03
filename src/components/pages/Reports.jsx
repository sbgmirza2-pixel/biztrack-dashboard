// src/components/pages/Reports.jsx
import React, { useState, useEffect } from "react";
import { getData } from "../utils/LocalStorage";

const Reports = () => {
  const [sales, setSales] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    setSales(getData("sales") || []);
    setExpenses(getData("expenses") || []);
  }, []);

  // Filter data by date
  const filterByDate = (data) => {
    if (!fromDate || !toDate) return data;
    const from = new Date(fromDate);
    const to = new Date(toDate);
    return data.filter((d) => {
      const date = new Date(d.date);
      return date >= from && date <= to;
    });
  };

  const filteredSales = filterByDate(sales);
  const filteredExpenses = filterByDate(expenses);

  const totalSales = filteredSales.reduce((sum, s) => sum + Number(s.total), 0);
  const totalExpenses = filteredExpenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const profit = totalSales - totalExpenses;

  // CSV Export
  const exportCSV = (data, filename) => {
    if (!data.length) return alert("No data to export!");
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [Object.keys(data[0]).join(","), ...data.map((row) => Object.values(row).join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Reports</h2>

      {/* Date Filter */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} className="border p-2 rounded" />
        <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} className="border p-2 rounded" />
        <button className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700" onClick={() => { setFromDate(""); setToDate(""); }}>
          Clear Filter
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-green-200 rounded">
          <h3 className="font-semibold">Total Sales</h3>
          <p className="text-xl font-bold">${totalSales.toFixed(2)}</p>
        </div>
        <div className="p-4 bg-red-200 rounded">
          <h3 className="font-semibold">Total Expenses</h3>
          <p className="text-xl font-bold">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className="p-4 bg-blue-200 rounded">
          <h3 className="font-semibold">Profit / Loss</h3>
          <p className="text-xl font-bold">${profit.toFixed(2)}</p>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <button className="bg-green-600 text-white px-4 rounded hover:bg-green-700" onClick={() => exportCSV(filteredSales, "sales_report.csv")}>
          Export Sales CSV
        </button>
        <button className="bg-red-600 text-white px-4 rounded hover:bg-red-700" onClick={() => exportCSV(filteredExpenses, "expenses_report.csv")}>
          Export Expenses CSV
        </button>
      </div>

      {/* Recent Sales Table */}
      <div className="mb-6 overflow-x-auto">
        <h3 className="font-semibold mb-2">Recent Sales</h3>
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2">Product</th>
              <th className="p-2">Category</th>
              <th className="p-2">Quantity</th>
              <th className="p-2">Total</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredSales.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-2">{s.productName}</td>
                <td className="p-2">{s.productCategory}</td>
                <td className="p-2">{s.quantity}</td>
                <td className="p-2">${s.total}</td>
                <td className="p-2">{s.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent Expenses Table */}
      <div className="overflow-x-auto">
        <h3 className="font-semibold mb-2">Recent Expenses</h3>
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2">Title</th>
              <th className="p-2">Category</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.map((e) => (
              <tr key={e.id} className="border-t">
                <td className="p-2">{e.title}</td>
                <td className="p-2">{e.category}</td>
                <td className="p-2">${e.amount}</td>
                <td className="p-2">{e.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;