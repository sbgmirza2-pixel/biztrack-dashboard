// src/components/pages/Expenses.jsx
import React, { useState, useEffect } from "react";
import { getData, setData } from "../utils/LocalStorage";

const Expenses = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [editId, setEditId] = useState(null);

  // Load expenses from localStorage
  useEffect(() => {
    const stored = getData("expenses");
    setExpenses(stored);
  }, []);

  // Add or update expense
  const addOrUpdateExpense = () => {
    if (!title || !amount || !date) return alert("All fields are required!");

    const newExpense = {
      id: editId ? editId : Date.now(),
      title,
      amount: parseFloat(amount),
      date,
    };

    let updatedExpenses;
    if (editId) {
      // Update existing expense
      updatedExpenses = expenses.map((exp) =>
        exp.id === editId ? newExpense : exp
      );
      setEditId(null);
    } else {
      // Add new expense
      updatedExpenses = [...expenses, newExpense];
    }

    setExpenses(updatedExpenses);
    setData("expenses", updatedExpenses);

    // Clear form
    setTitle("");
    setAmount("");
    setDate("");
  };

  // Delete expense
  const deleteExpense = (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      const updated = expenses.filter((exp) => exp.id !== id);
      setExpenses(updated);
      setData("expenses", updated);
    }
  };

  // Edit expense
  const editExpense = (exp) => {
    setTitle(exp.title);
    setAmount(exp.amount);
    setDate(exp.date);
    setEditId(exp.id);
  };

  // Calculate total expenses
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Expenses</h2>

      {/* Form */}
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Title"
          className="border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          className="border p-2 rounded"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="date"
          className="border p-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
          onClick={addOrUpdateExpense}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* Expenses Table */}
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2">Title</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Date</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp.id} className="border-t">
              <td className="p-2">{exp.title}</td>
              <td className="p-2">{exp.amount.toFixed(2)}</td>
              <td className="p-2">{exp.date}</td>
              <td className="p-2 flex gap-2">
                <button
                  className="bg-green-500 text-white px-2 rounded hover:bg-green-600"
                  onClick={() => editExpense(exp)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 rounded hover:bg-red-600"
                  onClick={() => deleteExpense(exp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {expenses.length > 0 && (
            <tr className="border-t font-bold bg-gray-100">
              <td className="p-2">Total</td>
              <td className="p-2">{totalExpenses.toFixed(2)}</td>
              <td></td>
              <td></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Expenses;