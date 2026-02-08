import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/admin/login", {
        email,
        password
      });

      if (res.data.success) {

        localStorage.setItem(
          "admin",
          JSON.stringify(res.data.admin)
        );

        navigate("/admin");

      } else {
        setMsg("Invalid Admin Credentials ❌");
      }

    } catch {
      setMsg("Server Error ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50">

      <div className="bg-white p-8 rounded-xl shadow-xl w-[350px]">

        <h2 className="text-2xl font-bold mb-4 text-center">
          🔐 Admin Login
        </h2>

        {msg && (
          <p className="text-center text-red-500 mb-3">
            {msg}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            placeholder="Admin Email"
            className="w-full p-3 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-emerald-500 text-white py-2 rounded font-bold"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default AdminLogin;
