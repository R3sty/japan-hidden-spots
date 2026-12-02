const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM spots");
    return res.json(result.rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM spots WHERE spot_id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Spot not found" });
    }
    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", async (req, res) => {
  const { spot_name, prefecture, category } = req.body;
  const allowedCategories = ["restaurant", "food_stall", "sightseeing"];
  const userId = 1;
  const description = req.body.description;

  if (
    typeof spot_name !== "string" ||
    typeof prefecture !== "string" ||
    spot_name.trim() === "" ||
    prefecture.trim() === ""
  ) {
    return res.status(400).json({ error: "Invalid fields" });
  }

  if (
    typeof category !== "string" ||
    !allowedCategories.includes(category.trim())
  ) {
    return res.status(400).json({ error: "Invalid category" });
  }

  if (
    description !== undefined &&
    description !== null &&
    typeof description !== "string"
  ) {
    return res.status(400).json({ error: "Invalid description" });
  }

  const cleanDescription =
    description && description.trim() ? description.trim() : null;
  const cleanSpotName = spot_name.trim();
  const cleanPrefecture = prefecture.trim();
  const cleanCategory = category.trim();

  try {
    const result = await pool.query(
      "INSERT INTO spots (user_id, spot_name, prefecture, category, description) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [userId, cleanSpotName, cleanPrefecture, cleanCategory, cleanDescription],
    );
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router; //export routes
