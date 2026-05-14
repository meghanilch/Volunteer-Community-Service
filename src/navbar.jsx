import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar({ isLoggedIn, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleLogout = () => {
    setMobileMenuOpen(false);
    onLogout();
  };

  const navLink = (to, label) => (
    <Link
      to={to}
      onClick={() => setMobileMenuOpen(false)}
      className={`relative px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group ${
        location.pathname === to
          ? "text-white font-semibold"
          : "text-blue-100 hover:text-white"
      }`}
    >
      {label}
      <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
    </Link>
  );

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
  className="text-white text-3xl font-extrabold tracking-widest uppercase"
  style={{ fontFamily: "'Poppins', sans-serif", textShadow: "1px 1px 1px rgba(0, 0, 0, 0.6)" }}
>
  <Link to="/" className="hover:opacity-90">
    HelpUp
  </Link>
</div>


          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {!isLoggedIn && navLink("/login", "Login")}
            {isLoggedIn && navLink("/", "Home")}
            {navLink("/messages", "Messages")}
            {navLink("/settings", "Settings")}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-700 px-4 pb-4 pt-2 space-y-2 transition-all duration-300">
          {!isLoggedIn && navLink("/login", "Login")}
          {isLoggedIn && navLink("/", "Home")}
          {navLink("/messages", "Messages")}
          {navLink("/settings", "Settings")}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
