import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Stories() {

  const navigate = useNavigate();

  // States
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ================= AUTH + FETCH ================= */
  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("user"));

    // If user not logged in → redirect
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchStories = async () => {

      try {

        const res = await axios.get("http://localhost:5000/stories");

        // Safety check
        if (Array.isArray(res.data)) {
          setStories(res.data);
        } else {
          setStories([]);
        }

      } catch (err) {

        console.error(err);
        setError("❌ Failed to load stories");

      } finally {

        setLoading(false);

      }
    };

    fetchStories();

  }, [navigate]);

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <p className="text-xl font-bold text-emerald-600 animate-pulse">
          Loading Stories...
        </p>
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <p className="text-xl font-bold text-red-500">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 text-gray-900 px-6 py-10 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[450px] h-[450px] bg-emerald-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[450px] h-[450px] bg-amber-300/30 rounded-full blur-3xl"></div>

      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-12 text-center text-emerald-700 relative z-10"
      >
        📚 Explore Stories
      </motion.h1>

      {/* No Stories */}
      {stories.length === 0 && (
        <p className="text-center text-gray-600 font-semibold text-lg">
          No stories available yet 😔
        </p>
      )}

      {/* Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto relative z-10">

        {stories.map((story) => (

          <motion.div
            key={story.id}
            whileHover={{ y: -12 }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-200 shadow-xl"
          >

            {/* Image */}
            <img
              src={
                story.image ||
                "https://images.unsplash.com/photo-1532012197267-da84d127e765"
              }
              alt={story.title}
              className="h-48 w-full object-cover"
            />

            {/* Content */}
            <div className="p-5">

              <h3 className="text-xl font-bold mb-1 text-gray-900">
                {story.title}
              </h3>

              <p className="text-gray-600 text-sm mb-3">
                {story.category || "General"} • {story.level || "Beginner"}
              </p>

              <Link to={`/story/${story.id}`}>
                <button className="mt-2 w-full py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-lg shadow-md hover:scale-105 transition">
                  Start Story ▶️
                </button>
              </Link>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default Stories;
