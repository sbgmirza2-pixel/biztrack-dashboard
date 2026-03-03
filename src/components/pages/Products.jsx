import React, { useState, useEffect } from "react";
import { getData, setData } from "../utils/LocalStorage";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const [editingId, setEditingId] = useState(null);

  // Load products
  useEffect(() => {
    const stored = getData("products");
    setProducts(stored);
  }, []);

  // Add / Update Product
  const handleSubmit = () => {
    if (!name || !category || !price || !stock)
      return alert("All fields required!");

    if (editingId) {
      const updated = products.map((p) =>
        p.id === editingId
          ? { ...p, name, category, price: +price, stock: +stock }
          : p
      );

      setProducts(updated);
      setData("products", updated);
      setEditingId(null);
    } else {
      const newProduct = {
        id: Date.now(),
        name,
        category,
        price: +price,
        stock: +stock,
      };

      const updated = [...products, newProduct];
      setProducts(updated);
      setData("products", updated);
    }

    setName("");
    setCategory("");
    setPrice("");
    setStock("");
  };

  const editProduct = (product) => {
    setName(product.name);
    setCategory(product.category);
    setPrice(product.price);
    setStock(product.stock);
    setEditingId(product.id);
  };

  const deleteProduct = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    setData("products", updated);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Products</h2>

      {/* Form */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Product Name"
          className="border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category"
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 rounded"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Stock"
          className="border p-2 rounded"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* Table */}
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Category</th>
            <th className="p-2">Price</th>
            <th className="p-2">Stock</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-2">{p.name}</td>
              <td className="p-2">{p.category}</td>
              <td className="p-2">Rs {p.price}</td>
              <td
                className={`p-2 ${
                  p.stock < 5 ? "text-red-500 font-bold" : ""
                }`}
              >
                {p.stock}
              </td>
              <td className="p-2">
                <button
                  onClick={() => editProduct(p)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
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

export default Products;