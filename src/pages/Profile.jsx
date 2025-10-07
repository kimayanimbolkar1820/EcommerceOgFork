import React from "react";
import { Link } from "react-router-dom";

const Profile = () => {
  const sidebarLinks = [
    { name: "My Profile", path: "/profile/info" },
    { name: "My Orders", path: "/profile/orders" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Chat History", path: "/profile/chat" },
    { name: "Return & Warranty", path: "/profile/returns" },
    { name: "Addresses", path: "/profile/addresses" },
    { name: "Discounts", path: "/profile/discounts" },
    { name: "Notification", path: "/profile/notifications" },
    { name: "Log Out", path: "/logout" }, // You can handle logout separately
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-50 md:w-1/5 bg-gray-100 shadow-md p-6">
        <h2 className="text-2xl font-bold text-black mb-4">Hi, Emma!</h2>
        <ul className="space-y-2">
          {sidebarLinks.map((link, index) => (
            <li
              key={index}
              className="cursor-pointer p-3 rounded-lg text-gray-700 font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors"
            >
              <Link to={link.path}>{link.name}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Main content area */}
      <div className="flex-1 p-10">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">
          Personal Data
        </h3>
        <p className="text-gray-600 text-lg">
          Select an option from the sidebar to view your account details.
        </p>
      </div>
    </div>
  );
};

export default Profile;
