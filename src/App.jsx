import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";


import Dashboard from "./components/pages/Dashboard";
import Customers from "./components/pages/Customers";
import Products from "./components/pages/Products";
import Sales from "./components/pages/Sales";
import Expenses from "./components/pages/Expenses";
import Reports from "./components/pages/Reports";

function App() {
  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-6 bg-gray-100 min-h-screen">
          <Header />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/products" element={<Products />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/reports" element={<Reports />} />
            
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;