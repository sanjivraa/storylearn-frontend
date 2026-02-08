import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

function StoryView() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [story, setStory] = useState(null);

  const [selected, setSelected] = useState("");
  const [result, setResult] = useState("");
  const [isReading, setIsReading] = useState(false);

  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));


  /* ================= AUTH + LOAD STORY ================= */
  useEffect(() => {

    if (!user) {
      navigate("/login");
      return;
    }

    axios
      .get(`http://localhost:5000/stories/${id}`)
      .then((res) => {
        setStory(res.data);
        setLoading(false);
      })
      .catch(() => {
        navigate("/stories");
      });

  }, [id, navigate, user]);


  /* ================= TEXT TO SPEECH ================= */

  const speakStory = () => {

    if (!story) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
      story.content
    );

    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    speech.onend = () => {
      setIsReading(false);
    };

    window.speechSynthesis.speak(speech);
    setIsReading(true);
  };


  const stopReading = () => {
    window.speechSynthesis.cancel();
    setIsReading(false);
  };


  /* ================= QUIZ SUBMIT ================= */

  const submitQuiz = async () => {

    if (!selected) {
      setResult("⚠️ Please select an answer!");
      return;
    }

    if (selected === story.answer) {

      setResult("✅ Correct! Excellent Job!");

      // Save progress
      await axios.post(
        "http://localhost:5000/progress",
        {
          userId: user.id,
          storyId: story.id,
          score: 1,
        }
      );

    } else {

      setResult("❌ Wrong! Try Again!");

    }
  };


  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-emerald-50">
        <p className="text-xl font-bold text-emerald-600">
          Loading Story...
        </p>
      </div>
    );
  }


  if (!story) {
    return (
      <h1 className="text-center mt-20 text-gray-800 text-2xl">
        Story Not Found 😢
      </h1>
    );
  }


  /* ================= OPTIONS ARRAY ================= */

  const options = [
    story.option1,
    story.option2,
    story.option3,
    story.option4,
  ];


  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 px-6 py-12 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-emerald-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-amber-300/30 rounded-full blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-white/85 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-gray-200 relative z-10"
      >

        {/* Title */}
        <h1 className="text-4xl font-bold mb-6 text-center text-emerald-700">
          {story.title}
        </h1>


        {/* STORY */}
        <div className="bg-gradient-to-br from-white to-emerald-50 p-6 rounded-2xl mb-8 border border-gray-200 shadow-inner">

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-xl font-semibold text-gray-900">
              📖 Story Time
            </h2>

            {!isReading ? (
              <button
                onClick={speakStory}
                className="px-4 py-2 bg-emerald-500 text-white rounded-lg shadow hover:scale-105 transition"
              >
                🔊 Read Aloud
              </button>
            ) : (
              <button
                onClick={stopReading}
                className="px-4 py-2 bg-red-400 text-white rounded-lg shadow hover:scale-105 transition"
              >
                ⏹ Stop
              </button>
            )}

          </div>

          <p className="whitespace-pre-line text-gray-700 leading-relaxed text-lg max-h-72 overflow-y-auto pr-2">
            {story.content}
          </p>

        </div>


        {/* QUIZ */}
        <div className="bg-white/90 p-6 rounded-2xl border border-gray-200 shadow-lg">

          <h2 className="text-2xl font-semibold mb-4 text-gray-900">
            📝 Quick Quiz
          </h2>

          <p className="mb-4 text-gray-700">
            {story.question}
          </p>


          {/* OPTIONS */}
          <div className="space-y-3 mb-5">

            {options.map((opt, i) => (

              <label
                key={i}
                className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition
                ${
                  selected === opt
                    ? "border-emerald-500 bg-emerald-50"
                    : "border-gray-300 hover:bg-gray-50"
                }`}
              >

                <input
                  type="radio"
                  name="quiz"
                  value={opt}
                  checked={selected === opt}
                  onChange={() => setSelected(opt)}
                  className="accent-emerald-500"
                />

                <span className="text-gray-800">
                  {opt}
                </span>

              </label>

            ))}

          </div>


          {/* SUBMIT */}
          <button
            onClick={submitQuiz}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition"
          >
            Submit Answer 🚀
          </button>


          {/* RESULT */}
          {result && (
            <p className="mt-4 text-xl font-bold text-center text-emerald-700">
              {result}
            </p>
          )}

        </div>

      </motion.div>
    </div>
  );
}

export default StoryView;
