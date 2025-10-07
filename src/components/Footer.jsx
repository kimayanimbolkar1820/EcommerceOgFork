import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-black pt-10 pb-6 shadow-lg border-gray-300 border-2">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-0">
          {/* Company Info */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold mb-3">NEXTPICK</h2>
            <p>Damstraat 123</p>
            <p>1012 AB Amsterdam, The Netherlands</p>
            <p className="mt-3">© 2024 NEXTPICK. All Rights Reserved.</p>
          </div>

          {/* Working Hours */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold mb-3">Working Hours</h2>
            <p>Monday to Friday: 09:00 - 18:00</p>
            <p>Saturday: 10:00 - 16:00</p>
            <p>Sunday: Closed</p>
          </div>

          {/* Help & Support */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold mb-3">Help & Support</h2>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-red-500">Stores</a></li>
              <li><a href="#" className="hover:text-red-500">Help center</a></li>
              <li><a href="#" className="hover:text-red-500">Corporate website</a></li>
              <li><a href="#" className="hover:text-red-500">Payments</a></li>
              <li><a href="#" className="hover:text-red-500">Product returns</a></li>
              <li><a href="#" className="hover:text-red-500">FAQ</a></li>
              <li><a href="#" className="hover:text-red-500">Career</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex-1">
            <h2 className="text-xl font-semibold mb-3">Sign up for exclusive offers and the latest news!</h2>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email..."
                className="p-2 rounded-md text-gray-900 focus:outline-none"
              />
              <button className="bg-blue-600 text-white rounded-md py-2 hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </form>
            <div className="mt-4">
              <p>Phone: +31 20 123 4567</p>
              <p>Email: support@nextpick.com</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom Links */}
        <div className="mt-10 flex flex-col md:flex-row justify-between text-sm text-gray-400 border-t border-gray-700 pt-4">
          <div className="flex gap-4 flex-wrap">
            <a href="#" className="hover:text-white">Privacy policy</a>
            <a href="#" className="hover:text-white">Cookie settings</a>
            <a href="#" className="hover:text-white">Terms and conditions</a>
            <a href="#" className="hover:text-white">Imprint</a>
          </div>
          <p className="mt-2 md:mt-0">© 2024 NEXTPICK. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
