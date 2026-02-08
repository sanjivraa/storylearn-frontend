const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 5000;

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());

/* ================= DATABASE ================= */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "sanjiv123", // change if needed
  database: "storylearn_db",
});

/* ================= CONNECT ================= */
db.connect((err) => {
  if (err) {
    console.error("❌ Database Error:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

/* ================= TEST ================= */
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});


/* =====================================================
   USER REGISTER
===================================================== */
app.post("/register", (req, res) => {

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({
      success: false,
      msg: "All fields required",
    });
  }

  const checkSql = "SELECT id FROM users WHERE email=?";

  db.query(checkSql, [email], (err, data) => {

    if (err) return res.json(err);

    if (data.length > 0) {
      return res.json({
        success: false,
        msg: "Email already exists",
      });
    }

    const insertSql =
      "INSERT INTO users (name,email,password) VALUES (?,?,?)";

    db.query(insertSql, [name, email, password], (err) => {

      if (err) return res.json(err);

      res.json({
        success: true,
        msg: "Registered Successfully",
      });

    });

  });
});


/* =====================================================
   USER LOGIN
===================================================== */
app.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql = `
    SELECT id,name,email
    FROM users
    WHERE email=? AND password=?
  `;

  db.query(sql, [email, password], (err, data) => {

    if (err) return res.json(err);

    if (data.length > 0) {
      res.json({
        success: true,
        user: data[0],
      });
    } else {
      res.json({
        success: false,
        msg: "Invalid Credentials",
      });
    }

  });
});


/* =====================================================
   ADMIN LOGIN
===================================================== */
app.post("/admin/login", (req, res) => {

  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({
      success: false,
      msg: "All fields required"
    });
  }

  const sql = `
    SELECT id,name,email
    FROM admins
    WHERE email=? AND password=?
  `;

  db.query(sql, [email, password], (err, data) => {

    if (err) {
      console.log("Admin Login Error:", err);
      return res.status(500).json({
        success: false,
        msg: "Server Error"
      });
    }

    if (data.length > 0) {

      res.json({
        success: true,
        admin: data[0],
      });

    } else {

      res.json({
        success: false,
        msg: "Invalid Admin Credentials",
      });

    }

  });
});


/* =====================================================
   DASHBOARD
===================================================== */
app.get("/dashboard/:id", (req, res) => {

  const userId = req.params.id;

  const sql = `
    SELECT
      COUNT(DISTINCT story_id) AS stories,
      IFNULL(SUM(points),0) AS points,
      IFNULL(MAX(streak),0) AS streak
    FROM progress
    WHERE user_id=?
  `;

  db.query(sql, [userId], (err, data) => {

    if (err) return res.json(err);

    res.json(data[0]);

  });
});


/* =====================================================
   GET ALL STORIES
===================================================== */
app.get("/stories", (req, res) => {

  const sql = `
    SELECT
      id,
      title,
      content,
      question,
      option1,
      option2,
      option3,
      option4,
      answer,
      image,
      category,
      level
    FROM stories
    ORDER BY id DESC
  `;

  db.query(sql, (err, data) => {

    if (err) {
      console.log("Story Load Error:", err);
      return res.json([]);
    }

    res.json(data);

  });
});


/* =====================================================
   GET SINGLE STORY
===================================================== */
app.get("/stories/:id", (req, res) => {

  const id = req.params.id;

  const sql = "SELECT * FROM stories WHERE id=?";

  db.query(sql, [id], (err, data) => {

    if (err) return res.json(err);

    if (data.length === 0) {
      res.json(null);
    } else {
      res.json(data[0]);
    }

  });
});


/* =====================================================
   SAVE PROGRESS
===================================================== */
app.post("/progress", (req, res) => {

  const { userId, storyId, score } = req.body;

  if (!userId || !storyId) {
    return res.json({
      success: false,
      msg: "Missing data"
    });
  }

  const points = score === 1 ? 10 : 0;

  const sql = `
    INSERT INTO progress (user_id,story_id,points,streak)
    VALUES (?,?,?,1)
  `;

  db.query(sql, [userId, storyId, points], (err) => {

    if (err) return res.json(err);

    res.json({
      success: true
    });

  });
});


/* =====================================================
   ADMIN ADD STORY (WITH OPTIONS)
===================================================== */
app.post("/stories", (req, res) => {

  const {
    title,
    content,
    question,

    option1,
    option2,
    option3,
    option4,

    answer,
    image,
    category,
    level
  } = req.body;

  if (
    !title ||
    !content ||
    !question ||
    !option1 ||
    !option2 ||
    !option3 ||
    !option4 ||
    !answer
  ) {
    return res.json({
      success: false,
      msg: "All fields required"
    });
  }

  const sql = `
    INSERT INTO stories
    (
      title,
      content,
      question,
      option1,
      option2,
      option3,
      option4,
      answer,
      image,
      category,
      level
    )
    VALUES (?,?,?,?,?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      title,
      content,
      question,

      option1,
      option2,
      option3,
      option4,

      answer,
      image || "",
      category || "General",
      level || "Beginner"
    ],
    (err) => {

      if (err) {
        console.log("Add Story Error:", err);
        return res.json(err);
      }

      res.json({
        success: true
      });

    }
  );
});


/* =====================================================
   DELETE STORY
===================================================== */
app.delete("/stories/:id", (req, res) => {

  const id = req.params.id;

  const sql = "DELETE FROM stories WHERE id=?";

  db.query(sql, [id], (err) => {

    if (err) return res.json(err);

    res.json({
      success: true
    });

  });
});


/* =====================================================
   START SERVER
===================================================== */
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
