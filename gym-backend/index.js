const express = require("express");
const cors = require("cors");
const session = require("express-session");
const authRoutes = require("./routes/auth");
const membershipRoutes = require("./routes/Membership");
const enrollRoutes = require("./routes/Enrolluser");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", membershipRoutes);
app.use("/api", enrollRoutes)
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

app.use(cors({
  origin: "http://192.168.43.240:5173", // Vite dev server
  credentials: true
}));

app.use(express.json());

app.use(
  session({
    name: "sessionId",
    secret: "your_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // true in production with HTTPS
      maxAge: 1000 * 60 * 60 // 1 hour
    }
  })
);
app.post("/api/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }

    res.clearCookie("sessionId");
    res.status(200).json({ message: "Logged out successfully" });
  });
});

