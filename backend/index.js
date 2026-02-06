// import express from "express";
// import cors from "cors";

// const app = express();
// const PORT = 3001;

// app.use(cors());
// app.use(express.json());

// // Root route
// app.get("/", (req, res) => {
//   res.send("Hello World - Backend is alive");
// });

// // POST route for demo
// app.post("/create-session", (req, res) => {
//   res.json({ message: "POST /create-session works!" });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });





import express from "express";
import cors from "cors";
import axios from "axios";
import "dotenv/config";

const app = express();
const PORT = 3001;

// ================== MIDDLEWARE ==================
app.use(cors());
app.use(express.json());

// ================== ROOT CHECK ==================
app.get("/", (req, res) => {
  res.send("HeyGen backend is running");
});

// ================== CREATE LIVE AVATAR SESSION ==================
app.post("/create-session", async (req, res) => {
  try {
    const response = await axios.post(
      "https://api.heygen.com/v1/liveavatar/session",
      {
        // ⚠️ CHANGE THIS to a real avatar ID from HeyGen dashboard
        avatar_id: "DEFAULT_AVATAR_ID",

        // Language for avatar speech
        language: "ru"
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HEYGEN_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    // 🔍 IMPORTANT: log full response for inspection
    console.log("===== HEYGEN SESSION RESPONSE =====");
    console.log(JSON.stringify(response.data, null, 2));
    console.log("==================================");

    // Send everything to frontend (demo-friendly)
    res.json(response.data);

  } catch (error) {
    console.error("===== HEYGEN ERROR =====");
    console.error(error.response?.data || error.message);
    console.error("========================");

    res.status(500).json({
      error: "Failed to create HeyGen Live Avatar session"
    });
  }
});

// ================== START SERVER ==================
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
