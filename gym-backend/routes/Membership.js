const express = require("express");
const router = express.Router();
const db = require("../db");

/* Add Membership */
router.post("/memberships", (req, res) => {
  const { name, plan, amount } = req.body;

  if (!name || !plan || !amount) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql =
    "INSERT INTO `m-plan` (MName, Plan, Amount) VALUES (?, ?, ?)";

  db.query(sql, [name, plan, amount], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Membership added successfully" });
  });
});

/* Get Membership List */
router.get("/memberships", (req, res) => {
  db.query("SELECT * FROM `m-plan`", (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json([]);
    }
    res.json(result);
  });
});

/* Get Membership By ID */
router.get("/memberships/:id", (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM `m-plan` WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Membership not found" });
    }

    res.json(result[0]);
  });
});

/* Update Membership */
router.put("/memberships/:id", (req, res) => {
  const { id } = req.params;
  const { name, plan, amount } = req.body;

  if (!name || !plan || !amount) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql =
    "UPDATE `m-plan` SET MName = ?, Plan = ?, Amount = ? WHERE id = ?";

  db.query(sql, [name, plan, amount, id], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json(err);
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Membership not found" });
    }

    res.json({ message: "Membership updated successfully" });
  });
});


module.exports = router;
