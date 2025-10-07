// src/layouts/PublicLayout.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

const PublicLayout = ({ setSearchQuery }) => {
  return (
    <div className="h-auto w-full">
      <Navbar setSearchQuery={setSearchQuery} />
      <Outlet /> {/* This will render nested pages */}
      <Footer />
    </div>
  );
};

export default PublicLayout;
