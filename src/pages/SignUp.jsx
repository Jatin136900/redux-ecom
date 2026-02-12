




import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function getUsedAccounts() {
    const raw = localStorage.getItem("usedAccounts");
    return raw ? JSON.parse(raw) : [];
  }

  function saveUsedAccounts(accounts) {
    localStorage.setItem("usedAccounts", JSON.stringify(accounts));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (busy) return;

    setBusy(true);
    setMessage("");

    const form = new FormData(e.target);
    const firstName = form.get("firstName")?.trim();
    const contact = form.get("email")?.trim()?.toLowerCase();
    const password = form.get("password")?.trim();

    if (!firstName || !contact || !password) {
      setMessage("⚠️ Please fill all required fields.");
      setBusy(false);
      return;
    }

    const usedAccounts = getUsedAccounts();
    const existing = usedAccounts.find((a) => a.email === contact);

    if (existing) {
      setMessage("⚠️ Account already exists.");
      setBusy(false);
      return;
    }

    const userObj = {
      id: Date.now(),
      name: firstName,
      email: contact,
      password,
    };

    usedAccounts.push(userObj);
    saveUsedAccounts(usedAccounts);

    setMessage("🎉 Account created! Redirecting...");
    setTimeout(() => navigate("/LoginPage"), 800);
  };


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800">
          Create a new account
        </h2>
        <p className="text-center text-gray-500 mt-1 mb-4 text-sm">
          It's quick and easy.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex gap-2">
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              className="border border-gray-300 rounded-lg px-3 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Surname"
              className="border border-gray-300 rounded-lg px-3 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">
              Date of birth
            </label>
            <div className="flex gap-2 mt-1">
              <select name="day" className="...">
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i + 1}>{i + 1}</option>
                ))}
              </select>
              <select name="month" className="...">
                {[
                  "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec",
                ].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <select name="year" className="...">
                {Array.from({ length: 100 }, (_, i) => (
                  <option key={i}>{2025 - i}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">Gender</label>
            <div className="flex justify-between mt-1">
              {["Female", "Male", "Custom"].map((g) => (
                <label key={g} className="flex items-center gap-2 border rounded-lg px-3 py-1 w-[32%] justify-center cursor-pointer">
                  <input type="radio" name="gender" value={g} required />
                  <span className="text-sm">{g}</span>
                </label>
              ))}
            </div>
          </div>

          <input
            type="text"
            name="email"
            placeholder="Mobile number or email address"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="New password"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          />

          <p className="text-xs text-gray-500 mt-2 leading-snug">
            By clicking Sign Up, you agree to our{" "}
            <span className="text-blue-600 underline cursor-pointer">Terms</span>,{" "}
            <span className="text-blue-600 underline cursor-pointer">Privacy Policy</span>{" "}
            and <span className="text-blue-600 underline cursor-pointer">Cookies Policy</span>.
          </p>

          <button
            type="submit"
            disabled={busy}
            className={`bg-amber-700 hover:bg-green-700 text-white font-bold py-2 rounded-lg text-lg mt-3 transition-all cursor-pointer ${busy ? "opacity-60 cursor-not-allowed" : ""}`}
          >
            {busy ? "Processing..." : "Sign Up"}
          </button>

          {message && (
            <p className="mt-3 text-center text-red-600 font-semibold">{message}</p>
          )}
        </form>

        <p
          onClick={() => navigate("/LoginPage")}
          className="text-blue-600 text-center mt-4 text-sm font-medium cursor-pointer hover:underline"
        >
          Already have an account?
        </p>
      </div>
    </div>
  );
}
