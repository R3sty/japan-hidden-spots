const express = require("express");
const router = express();
const pool = require("../db/pool");

router.post("/signup", async (req, res) => {
  const { name, username, email, password } = req.body;

  if (
    typeof name !== "string" ||
    typeof username !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    name.trim() === "" ||
    username.trim() === "" ||
    email.trim() === "" ||
    password.trim() === ""
  ) {
    return res.status(400).json({
      error: "All fields are required",
    });
  }

  try {
    // TODO: Hash password before inserting into database.
    const result = await pool.query(
      "INSERT INTO users (name, username, email, password_hash) VALUES ($1, $2, $3, $4) RETURNING name, username, email, created_at",
      [name, username, email, password],
    );
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});
