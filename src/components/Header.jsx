import React from "react";

const Header = () => {
  return (
    <div className="bg-white shadow-sm p-4 flex justify-between items-center rounded-lg">
      
      {/* Left Side */}
      <h1 className="text-xl font-semibold">
        Dashboard
      </h1>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-gray-300"
        />

        {/* Profile */}
        <div className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold">
          S
        </div>

      </div>
    </div>
  );
};

export default Header;