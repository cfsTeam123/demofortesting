const express = require("express");
const crypto = require("crypto");
const db = require("../db");

const router = express.Router();

/**
 * LOGIN
 */
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  // Convert password to MD5
  const md5Password = crypto
    .createHash("md5")
    .update(password)
    .digest("hex");

  // 1️⃣ Update expired enrollments
  const expireSql = `
    UPDATE enrollusers
    SET Status = 'Expired'
    WHERE ExpDate < CURDATE()
      AND Status != 'Expired'
  `;

  db.query(expireSql, (expireErr) => {
    if (expireErr) {
      console.error("Error updating expired users:", expireErr);
      return res.status(500).json({ message: "Server error" });
    }

    // 2️⃣ Login check
    const loginSql =
      "SELECT * FROM login WHERE Username = ? AND Password = ?";

    db.query(loginSql, [username, md5Password], (err, results) => {
      if (err) {
        console.error("Login error:", err);
        return res.status(500).json({ message: "Server error" });
      }

      if (results.length === 0) {
        return res
          .status(401)
          .json({ message: "Invalid username or password" });
      }

      

      res.json({
        message: "Login successful",
        user: {
          username: results[0].Username,
        },
      });
    });
  });
});

/**
 * LOGOUT
 */
router.post("/logout", (req, res) => {
  if (!req.session) {
    return res.json({ message: "Logged out successfully" });
  }

  req.session.destroy((err) => {
    if (err) {
      console.error("Logout error:", err);
      return res.status(500).json({ message: "Logout failed" });
    }

    res.clearCookie("connect.sid");
    res.json({ message: "Logged out successfully" });
  });
});

module.exports = router;
