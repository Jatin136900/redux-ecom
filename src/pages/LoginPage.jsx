

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { addToCart } from "../features/cart/cartSlice";
import Girl from "../assets/img/Girl.png";

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [message, setMessage] = useState("");

  function getUsedAccounts() {
    const raw = localStorage.getItem("usedAccounts");
    return raw ? JSON.parse(raw) : [];
  }

  const handleSubmit = (formData) => {
    const contact = formData.get("email")?.trim()?.toLowerCase();
    const password = formData.get("password")?.trim();

    const usedAccounts = getUsedAccounts();
    const existingUser = usedAccounts.find((a) => a.email === contact);

    if (existingUser && existingUser.password === password) {
      const userObj = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
      };

      dispatch(login(userObj));
      setMessage("✅ Login Successful!");

      const pending = localStorage.getItem("pendingAddToCart");
      if (pending) {
        const { product } = JSON.parse(pending);
        dispatch(addToCart(product));
        localStorage.removeItem("pendingAddToCart");
      }

      setTimeout(() => navigate("/"), 800);
    } else {
      setMessage("❌ Invalid credentials.");
    }
  };

 

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-5xl">
        {/* Left side illustration */}
        <div className="hidden md:flex flex-col justify-center items-center w-1/2 bg-gray-50 p-6 lg:p-10">
          <img
            src={Girl}
            alt="illustration"
            className="w-56 md:w-72 mb-6 object-contain"
          />
          <p className="text-gray-500 text-center text-sm sm:text-base md:text-lg font-medium">
            Welcome back! Please enter your details to continue.
          </p>
        </div>

        {/* Right side form */}
        <div className="flex flex-col justify-center w-full md:w-1/2 p-6 sm:p-8 md:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center md:text-left">
            Login
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(new FormData(e.target));
            }}
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              name="email"
              placeholder="Email or Mobile Number"
              className="border border-gray-300 rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border border-gray-300 rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              required
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 shadow-lg transition-all mt-2"
            >
              Login
            </button>
          </form>

          {message && (
            <p className="mt-4 text-center md:text-left text-green-600 font-semibold">
              {message}
            </p>
          )}

          <Link to="/SignUp">
            <button className="mt-4 w-full py-3 rounded-xl font-semibold text-purple-700 border-2 border-purple-500 hover:bg-purple-50 transition-all">
              Sign Up
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
