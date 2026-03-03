// src/components/pages/Sales.jsx
import React, { useState, useEffect } from "react";
import { getData, setData } from "../utils/LocalStorage";

const Sales = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);

  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [editId, setEditId] = useState(null); // Edit mode

  // Load products and sales from localStorage
  useEffect(() => {
    setProducts(getData("products"));
    setSales(getData("sales"));
  }, []);

  // Add or Update sale
  const addOrUpdateSale = () => {
    if (!selectedProduct || !quantity) return alert("Select product and enter quantity!");

    const product = products.find((p) => p.id === parseInt(selectedProduct));
    if (!product) return;

    const total = product.price * quantity;

    if (editId) {
      // Update existing sale
      const updatedSales = sales.map((s) =>
        s.id === editId
          ? {
              ...s,
              productId: product.id,
              productName: product.name,
              productCategory: product.category,
              quantity,
              total,
            }
          : s
      );
      setSales(updatedSales);
      setData("sales", updatedSales);
      setEditId(null);
    } else {
      // Add new sale
      const sale = {
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        productCategory: product.category,
        quantity,
        total,
      };
      const updatedSales = [...sales, sale];
      setSales(updatedSales);
      setData("sales", updatedSales);
    }

    // Clear form
    setSelectedProduct("");
    setQuantity(1);
  };

  // Delete sale
  const deleteSale = (id) => {
    if (window.confirm("Are you sure you want to delete this sale?")) {
      const updatedSales = sales.filter((s) => s.id !== id);
      setSales(updatedSales);
      setData("sales", updatedSales);
    }
  };

  // Edit sale
  const editSale = (sale) => {
    setSelectedProduct(sale.productId.toString());
    setQuantity(sale.quantity);
    setEditId(sale.id);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Sales</h2>

      {/* Form */}
      <div className="mb-6 flex gap-2">
        <select
          className="border p-2 rounded"
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
        >
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          className="border p-2 rounded w-20"
          value={quantity}
          min={1}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
        />

        <button
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
          onClick={addOrUpdateSale}
        >
          {editId ? "Update Sale" : "Add Sale"}
        </button>
      </div>

      {/* Sales Table */}
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2">Product</th>
            <th className="p-2">Category</th>
            <th className="p-2">Quantity</th>
            <th className="p-2">Total</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id} className="border-t">
              <td className="p-2">{s.productName}</td>
              <td className="p-2">{s.productCategory}</td>
              <td className="p-2">{s.quantity}</td>
              <td className="p-2">{s.total}</td>
              <td className="p-2 flex gap-2">
                <button
                  className="bg-green-500 text-white px-2 rounded hover:bg-green-600"
                  onClick={() => editSale(s)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 rounded hover:bg-red-600"
                  onClick={() => deleteSale(s.id)}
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

export default Sales;