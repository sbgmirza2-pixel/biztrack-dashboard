// src/components/pages/Customers.jsx
import React, { useState, useEffect } from "react";
import {getData ,setData } from "../utils/LocalStorage";

const Customers = () => {
  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Customers list
  const [customers, setCustomers] = useState([]);

  // Load customers from localStorage on mount
  useEffect(() => {
    const stored = getData("customers");
    setCustomers(stored);
  }, []);
      const deleteCustomer = (id) => {
  const updated = customers.filter((c) => c.id !== id);
  setCustomers(updated);
  setData("customers", updated);
};

const editCustomer = (customer) => {
  setName(customer.name);
  setPhone(customer.phone);
  setAddress(customer.address);
  setEditingId(customer.id);
};
  // Add new customer
 const addCustomer = () => {
  if (!name || !phone || !address) return alert("All fields required!");

  if (editingId) {
    // Update Mode
    const updated = customers.map((c) =>
      c.id === editingId
        ? { ...c, name, phone, address }
        : c
    );

    setCustomers(updated);
    setData("customers", updated);
    setEditingId(null);
  } else {
    // Add Mode
    const newCustomer = {
      id: Date.now(),
      name,
      phone,
      address,
      totalPurchase: 0,
      balance: 0,
    };

    const updated = [...customers, newCustomer];
    setCustomers(updated);
    setData("customers", updated);
  }

  setName("");
  setPhone("");
  setAddress("");
};

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Customers</h2>

      {/* Form */}
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Phone"
          className="border p-2 rounded"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          type="text"
          placeholder="Address"
          className="border p-2 rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
          onClick={addCustomer}
        >
          Add
        </button>
        <button
  onClick={() => editCustomer(c)}
  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 mr-2"
>
  Edit
</button>
      </div>

      {/* Customers Table */}
      <table className="w-full bg-white rounded shadow">
      <thead>
  <tr className="bg-gray-200 text-left">
    <th className="p-2">Name</th>
    <th className="p-2">Phone</th>
    <th className="p-2">Address</th>
    <th className="p-2">Total Purchase</th>
    <th className="p-2">Balance</th>
    <th className="p-2">Actions</th>
  </tr>
</thead>
       <tbody>
  {customers.map((c) => (
    <tr key={c.id} className="border-t">
      <td className="p-2">{c.name}</td>
      <td className="p-2">{c.phone}</td>
      <td className="p-2">{c.address}</td>
      <td className="p-2">{c.totalPurchase}</td>
      <td className="p-2">{c.balance}</td>
     <td className="p-2">
  <button
    onClick={() => editCustomer(c)}
    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 mr-2"
  >
    Edit
  </button>

  <button
    onClick={() => deleteCustomer(c.id)}
    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
  >
    Delete
  </button>
</td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
};

export default Customers;