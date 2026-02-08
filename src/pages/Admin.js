import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Admin() {

  const navigate = useNavigate();

  /* ================= STATES ================= */

  const [stories, setStories] = useState([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [question, setQuestion] = useState("");

  const [opt1, setOpt1] = useState("");
  const [opt2, setOpt2] = useState("");
  const [opt3, setOpt3] = useState("");
  const [opt4, setOpt4] = useState("");

  const [answer, setAnswer] = useState("");
  const [image, setImage] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);


  /* ================= AUTH CHECK ================= */

  useEffect(() => {

    const admin = JSON.parse(localStorage.getItem("admin"));

    if (!admin) {
      navigate("/admin-login");
      return;
    }

    loadStories();

  }, [navigate]);


  /* ================= LOAD STORIES ================= */

  const loadStories = async () => {

    try {

      const res = await axios.get("http://localhost:5000/stories");

      if (Array.isArray(res.data)) {
        setStories(res.data);
      } else {
        setStories([]);
      }

    } catch (err) {

      console.log("Load error:", err);
      setStories([]);

    } finally {

      setLoading(false);

    }
  };


  /* ================= ADD STORY ================= */

  const addStory = async (e) => {

    e.preventDefault();

    if (
      !title ||
      !content ||
      !question ||
      !opt1 ||
      !opt2 ||
      !opt3 ||
      !opt4 ||
      !answer
    ) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    try {

      await axios.post("http://localhost:5000/stories", {

        title,
        content,
        question,

        option1: opt1,
        option2: opt2,
        option3: opt3,
        option4: opt4,

        answer,
        image,

      });

      setMessage("✅ Story Added Successfully!");

      setTitle("");
      setContent("");
      setQuestion("");

      setOpt1("");
      setOpt2("");
      setOpt3("");
      setOpt4("");

      setAnswer("");
      setImage("");

      loadStories();

    } catch (err) {

      console.log("Add error:", err);
      setMessage("❌ Failed to add story");

    }
  };


  /* ================= DELETE ================= */

  const deleteStory = async (id) => {

    if (!window.confirm("Delete this story?")) return;

    try {

      await axios.delete(`http://localhost:5000/stories/${id}`);

      loadStories();

    } catch (err) {

      console.log("Delete error:", err);
      alert("Delete failed");

    }
  };


  /* ================= LOGOUT ================= */

  const logout = () => {

    localStorage.removeItem("admin");
    navigate("/admin-login");

  };


  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <p className="text-xl font-bold text-emerald-600">
          Loading Admin Panel...
        </p>
      </div>
    );
  }


  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 px-6 py-12">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10 max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-emerald-700">
          👨‍💼 Admin Dashboard
        </h1>

        <button
          onClick={logout}
          className="px-4 py-2 bg-red-500 text-white rounded font-semibold"
        >
          Logout
        </button>

      </div>


      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">


        {/* ADD STORY */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-6 rounded-2xl shadow-xl"
        >

          <h2 className="text-2xl font-bold mb-5">
            ➕ Add New Story
          </h2>

          {message && (
            <p className="mb-4 font-semibold text-emerald-600">
              {message}
            </p>
          )}

          <form onSubmit={addStory} className="space-y-3">

            <input
              type="text"
              placeholder="Story Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border rounded"
            />

            <textarea
              placeholder="Story Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="4"
              className="w-full p-3 border rounded"
            />

            <input
              type="text"
              placeholder="Quiz Question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full p-3 border rounded"
            />

            {/* OPTIONS */}

            <input
              type="text"
              placeholder="Option A"
              value={opt1}
              onChange={(e) => setOpt1(e.target.value)}
              className="w-full p-3 border rounded"
            />

            <input
              type="text"
              placeholder="Option B"
              value={opt2}
              onChange={(e) => setOpt2(e.target.value)}
              className="w-full p-3 border rounded"
            />

            <input
              type="text"
              placeholder="Option C"
              value={opt3}
              onChange={(e) => setOpt3(e.target.value)}
              className="w-full p-3 border rounded"
            />

            <input
              type="text"
              placeholder="Option D"
              value={opt4}
              onChange={(e) => setOpt4(e.target.value)}
              className="w-full p-3 border rounded"
            />


            {/* CORRECT ANSWER */}

            <input
              type="text"
              placeholder="Correct Answer (A/B/C/D)"
              value={answer}
              onChange={(e) =>
                setAnswer(e.target.value.toUpperCase())
              }
              maxLength={1}
              className="w-full p-3 border rounded"
            />


            {/* IMAGE */}

            <input
              type="text"
              placeholder="Image URL (optional)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full p-3 border rounded"
            />


            <button
              type="submit"
              className="w-full py-3 bg-emerald-500 text-white font-bold rounded"
            >
              Add Story 🚀
            </button>

          </form>
        </motion.div>


        {/* STORY LIST */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-6 rounded-2xl shadow-xl"
        >

          <h2 className="text-2xl font-bold mb-5">
            📚 All Stories
          </h2>

          {stories.length === 0 ? (

            <p className="text-gray-500 text-center mt-10">
              No stories yet
            </p>

          ) : (

            <div className="space-y-4 max-h-[420px] overflow-y-auto">

              {stories.map((story) => (

                <div
                  key={story.id}
                  className="p-4 border rounded flex justify-between"
                >

                  <div>
                    <h3 className="font-bold">
                      {story.title}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {story.content?.substring(0, 70)}...
                    </p>
                  </div>

                  <button
                    onClick={() => deleteStory(story.id)}
                    className="text-red-500 font-bold"
                  >
                    ❌
                  </button>

                </div>

              ))}

            </div>

          )}

        </motion.div>

      </div>

    </div>
  );
}

export default Admin;
