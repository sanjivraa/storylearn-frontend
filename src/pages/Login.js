import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  // States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Submit Handler
  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMsg("");

    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      // Check backend response
      if (res.data.success) {

        // Save user in browser
        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );

        setMsg("Login Successful ✅");

        // Redirect
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);

      } else {
        setMsg("Invalid Email or Password ❌");
      }

    } catch (err) {
      console.error(err);
      setMsg("Server Error ❌ Try again");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 relative overflow-hidden">

      {/* Soft Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-emerald-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-amber-300/30 rounded-full blur-3xl"></div>

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/80 backdrop-blur-xl p-10 rounded-2xl shadow-2xl w-full max-w-md text-gray-900 border border-gray-200 relative z-10"
      >

        <h2 className="text-3xl font-bold text-center mb-2 text-emerald-700">
          Welcome Back 👋
        </h2>

        <p className="text-center text-gray-600 mb-6">
          Login to continue learning
        </p>

        {/* Message */}
        {msg && (
          <p className="text-center mb-4 font-semibold text-emerald-600">
            {msg}
          </p>
        )}

        {/* Form */}
        <form className="space-y-5" onSubmit={handleLogin}>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 p-3 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full mt-1 p-3 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login 🚀"}
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-emerald-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </motion.div>
    </div>
  );
}

export default Login;
