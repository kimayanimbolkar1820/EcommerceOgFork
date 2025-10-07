import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

// Public Pages
import Category from "./components/Category";
import ProductPage from "./pages/ProductPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminProducts from "./pages/admin/AdminProducts";

// Context
import { WishlistProvider } from "./context/WishlistContext";
import { SearchProvider } from "./context/SearchContext";

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <SearchProvider>
    <WishlistProvider>
    <Router>
      <Routes>
        {/* 🌐 Public Layout */}
        <Route element={<PublicLayout setSearchQuery={setSearchQuery} />}>
          <Route
            path="/product"
            element={
              <>
                <Category />
                <ProductPage searchQuery={searchQuery} />
              </>
            }
          />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/profile" element={<Profile />} />
            <Route path="/wishlist" element={<Wishlist />} />
        </Route>

        {/* 🔒 Admin Layout */}
        <Route element={<AdminLayout />}>
          {/* Add more admin pages later */}
          {/* <Route path="/admin/products" element={<AdminProducts />} /> */}
          <Route path="/admin" element={<AdminDashboard />} />
           <Route path="/admin/products" element={<AdminProducts />} />

        </Route>
        <Route path="/adminlogin" element={<AdminLogin />} />
      </Routes>
    </Router>
    </WishlistProvider>
    </SearchProvider>
  );
};

export default App;
