import React, { useState } from "react";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { IoMdLogIn } from "react-icons/io";
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from '../assets/img/logo.png';

export default function Header({ currency, setCurrency }) {
  const [open, setOpen] = useState(false);

  // 🔥 Redux cart
  const cartItems = useSelector((state) => state.cart.items);

  // 🔥 Redux auth (optional)
  const { isAuthenticated } = useSelector((state) => state.auth);

  function added() {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  return (
    <header className="bg-amber-700 text-white sticky top-0 left-0 w-full z-50 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4 md:px-8 py-3">

        <Link to="/">
          <img src={logo} alt="Logo" className="h-12 w-auto md:h-14" />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-lg">

          <div className="flex gap-2 bg-gray-200 p-1 rounded-full shadow-inner">
            <button
              onClick={() => setCurrency("INR")}
              className={`px-4 py-1 rounded-full font-bold transition-all duration-300 ${
                currency === "INR"
                  ? "bg-yellow-400 text-white"
                  : "text-gray-700 hover:bg-yellow-200"
              }`}
            >
              ₹
            </button>

            <button
              onClick={() => setCurrency("USD")}
              className={`px-4 py-1 rounded-full font-bold transition-all duration-300 ${
                currency === "USD"
                  ? "bg-yellow-400 text-white"
                  : "text-gray-700 hover:bg-yellow-200"
              }`}
            >
              $
            </button>
          </div>

          <NavLink to="/" className={({ isActive }) =>
            isActive ? "text-yellow-300 font-semibold" : "hover:text-yellow-300 transition"
          }>
            Home
          </NavLink>

          <NavLink to="about" className={({ isActive }) =>
            isActive ? "text-yellow-300 font-semibold" : "hover:text-yellow-300 transition"
          }>
            About
          </NavLink>

          <NavLink to="contact" className={({ isActive }) =>
            isActive ? "text-yellow-300 font-semibold" : "hover:text-yellow-300 transition"
          }>
            Contact
          </NavLink>

          <div className="flex gap-6 text-2xl relative items-center">

            <div className="relative">
              <Link to="AddToCart" className="hover:text-yellow-300 transition relative">
                <FaShoppingCart />
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-semibold w-5 h-5 flex items-center justify-center rounded-full">
                  {added()}
                </span>
              </Link>
            </div>

            {isAuthenticated ? (
              <Link to="Logout" className="hover:text-yellow-300 transition">
                <IoMdLogIn />
              </Link>
            ) : (
              <Link to="LoginPage" className="hover:text-yellow-300 transition">
                <IoMdLogIn />
              </Link>
            )}

          </div>
        </nav>

        <button
          className="md:hidden text-3xl focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu same UI */}
      <div className={`md:hidden bg-amber-800 text-white overflow-hidden transition-all duration-300 ${
        open ? "max-h-screen" : "max-h-0"
      }`}>
        <nav className="flex flex-col gap-4 text-lg p-4">

          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="about" onClick={() => setOpen(false)}>About</NavLink>
          <NavLink to="contact" onClick={() => setOpen(false)}>Contact</NavLink>

          <div className="flex justify-center gap-6 text-xl mt-2">
            <Link to="AddToCart">
              <FaShoppingCart /> <span>{added()}</span>
            </Link>

            {isAuthenticated ? (
              <Link to="Logout"><IoMdLogIn /></Link>
            ) : (
              <Link to="LoginPage"><IoMdLogIn /></Link>
            )}
          </div>

        </nav>
      </div>
    </header>
  );
}
