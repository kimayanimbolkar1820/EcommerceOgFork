// src/layouts/AdminLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
     <AdminSidebar />
       <div className="flex-1 ml-64 p-8">
      <Outlet /> {/* Admin pages render here */}
      </div>
    </div>
  );
};

export default AdminLayout;
