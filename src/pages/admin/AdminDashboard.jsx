// src/pages/admin/AdminDashboard.jsx
import React from "react";

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-4 text-gray-800">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-600 text-sm">Total Users</h2>
          <p className="text-2xl font-bold mt-2">1,240</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-600 text-sm">Products</h2>
          <p className="text-2xl font-bold mt-2">58</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-600 text-sm">Orders</h2>
          <p className="text-2xl font-bold mt-2">126</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-600 text-sm">Revenue</h2>
          <p className="text-2xl font-bold mt-2">$5,340</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
