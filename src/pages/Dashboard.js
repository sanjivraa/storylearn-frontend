import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function Dashboard() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD USER ================= */
  useEffect(() => {

    const savedUser = JSON.parse(
      localStorage.getItem("user")
    );

    if (!savedUser) {
      navigate("/login");
      return;
    }

    setUser(savedUser);

    // Fetch Dashboard Data
    axios.get(
      `http://localhost:5000/dashboard/${savedUser.id}`
    )
    .then((res) => {
      setStats(res.data);
      setLoading(false);
    })
    .catch(() => {
      navigate("/login");
    });

  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <p className="text-xl font-bold text-emerald-600">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  /* Chart Data (Dynamic Later) */
  const progressData = {
    labels: ["Math", "Science", "English", "GK", "Coding"],
    datasets: [
      {
        label: "Progress %",
        data: [60, 70, 80, 65, 75], // can make dynamic later
        backgroundColor: [
          "#10b981",
          "#14b8a6",
          "#f59e0b",
          "#22c55e",
          "#84cc16",
        ],
        borderRadius: 8,
      },
    ],
  };

  const rewardData = {
    labels: ["Completed", "Remaining"],
    datasets: [
      {
        data: [
          stats.stories || 0,
          20 - (stats.stories || 0),
        ],
        backgroundColor: ["#10b981", "#f87171"],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 text-gray-900 px-6 py-10 relative overflow-hidden">

      {/* Soft Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[450px] h-[450px] bg-emerald-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[450px] h-[450px] bg-amber-300/30 rounded-full blur-3xl"></div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 relative z-10"
      >

        <div>
          <h1 className="text-4xl font-bold text-emerald-700">
            📊 Dashboard
          </h1>

          <p className="text-gray-600 mt-1">
            Welcome, {user.name} 👋
          </p>
        </div>

        {/* Go To Stories */}
        <Link to="/stories">
          <button className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transition">
            📚 Explore Stories
          </button>
        </Link>

      </motion.div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-12 relative z-10">

        {[
          ["📚 Stories", stats.stories || 0],
          ["🏆 Badges", stats.badges || 0],
          ["⭐ Points", stats.points || 0],
          ["🔥 Streak", (stats.streak || 0) + " Days"],
        ].map(([title, value], i) => (

          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-gray-200 shadow-xl"
          >

            <p className="text-gray-600">{title}</p>

            <h2 className="text-3xl font-bold mt-2 text-gray-900">
              {value}
            </h2>

          </motion.div>

        ))}

      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-8 relative z-10">

        {/* Bar Chart */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-gray-200 shadow-xl"
        >

          <h2 className="text-xl font-bold mb-4 text-gray-900">
            📈 Subject Progress
          </h2>

          <Bar data={progressData} />

        </motion.div>

        {/* Doughnut */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-gray-200 shadow-xl"
        >

          <h2 className="text-xl font-bold mb-4 text-gray-900">
            🏅 Completion Rate
          </h2>

          <Doughnut data={rewardData} />

        </motion.div>

      </div>

    </div>
  );
}

export default Dashboard;
