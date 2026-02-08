import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 text-gray-900 overflow-hidden relative">

      {/* Soft Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[450px] h-[450px] bg-emerald-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[450px] h-[450px] bg-amber-300/30 rounded-full blur-3xl"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white/80 backdrop-blur-xl fixed w-full z-50 border-b border-gray-200 shadow-sm">
        <h1 className="text-2xl font-bold tracking-wide text-emerald-700">
          📘 StoryLearn
        </h1>

        <div className="space-x-4">
          <Link to="/login">
            <button className="px-4 py-2 text-gray-700 hover:text-emerald-600 transition">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full font-semibold shadow-md hover:scale-105 transition">
              Register
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="pt-44 text-center px-6 relative z-10"
      >
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight text-gray-900">
          Learn Smarter <br /> Through Stories ✨
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10">
          Interactive learning with stories, quizzes, smart tracking,
          and personalized recommendations.
        </p>

        <div className="space-x-5">
          <Link to="/register">
            <button className="px-10 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-full shadow-xl hover:scale-110 transition">
              Start Learning 🚀
            </button>
          </Link>

          <Link to="/stories">
            <button className="px-10 py-3 bg-white/80 backdrop-blur rounded-full border border-gray-300 shadow hover:bg-white transition">
              View Demo
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-32 px-6 relative z-10">

        {[
          ["10K+", "Active Students"],
          ["500+", "Interactive Stories"],
          ["98%", "Success Rate"],
        ].map(([num, text], i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl text-center border border-gray-200 shadow-xl"
          >
            <h2 className="text-4xl font-bold mb-2 text-emerald-600">
              {num}
            </h2>
            <p className="text-gray-600">
              {text}
            </p>
          </motion.div>
        ))}

      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto mt-32 px-6 relative z-10">

        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Why StoryLearn?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            ["📖 Smart Stories", "Personalized learning paths."],
            ["🏆 Gamification", "Badges and achievements."],
            ["📊 Analytics", "Track your growth."],
          ].map(([title, desc], i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-gray-200 shadow-xl"
            >
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {title}
              </h3>
              <p className="text-gray-600">
                {desc}
              </p>
            </motion.div>
          ))}

        </div>

      </div>

      {/* Testimonials */}
      <div className="max-w-6xl mx-auto mt-40 px-6 relative z-10">

        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          What Our Students Say 💬
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            [
              "Rahul Kumar",
              "This platform helped me understand concepts easily. Learning feels fun now!",
              "⭐⭐⭐⭐⭐"
            ],
            [
              "Priya Sharma",
              "The stories and quizzes improved my confidence. Highly recommended!",
              "⭐⭐⭐⭐⭐"
            ],
            [
              "Arjun Patel",
              "Best learning website I’ve used. Progress tracking is amazing.",
              "⭐⭐⭐⭐⭐"
            ],
          ].map(([name, review, stars], i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl border border-gray-200 shadow-xl"
            >

              <p className="text-amber-500 text-lg mb-3">
                {stars}
              </p>

              <p className="text-gray-600 italic mb-5">
                “{review}”
              </p>

              <h4 className="font-bold text-emerald-700">
                — {name}
              </h4>

              <p className="text-sm text-gray-500">
                Verified Student
              </p>

            </motion.div>
          ))}

        </div>

      </div>

      {/* Footer */}
      <footer className="bg-white/90 py-10 text-center mt-32 border-t border-gray-200 relative z-10">
        <p className="text-gray-600">
          © 2026 StoryLearn. All rights reserved.
        </p>
      </footer>

    </div>
  );
}
