const express = require("express");
const router = express.Router();
const pool = require("../db/pool");

const allowedCategories = ["restaurant", "food_stall", "sightseeing"];

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM spots ORDER BY created_at DESC",
    );
    return res.json(result.rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id))) {
      return res.status(400).json({ error: "Invalid ID" });
    }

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
  // TODO: use logged-in user (Sprint 3)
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

router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id))) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const existingResult = await pool.query(
      "SELECT * FROM spots WHERE spot_id = $1",
      [id],
    );

    if (existingResult.rows.length === 0) {
      return res.status(404).json({ error: "Spot not found" });
    }

    const existingSpot = existingResult.rows[0];

    const { spot_name, prefecture, category, description } = req.body;
    const updatedSpotName = spot_name ?? existingSpot.spot_name;
    const updatedPrefecture = prefecture ?? existingSpot.prefecture;
    const updatedCategory = category ?? existingSpot.category;
    const updatedDescription = description ?? existingSpot.description;

    if (
      spot_name !== undefined &&
      (typeof spot_name !== "string" || spot_name.trim() === "")
    ) {
      return res.status(400).json({ error: "Invalid spot name" });
    }

    if (
      prefecture !== undefined &&
      (typeof prefecture !== "string" || prefecture.trim() === "")
    ) {
      return res.status(400).json({ error: "Invalid prefecture" });
    }

    if (
      category !== undefined &&
      (typeof category !== "string" ||
        !allowedCategories.includes(category.trim()))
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

    const cleanSpotName = updatedSpotName.trim();
    const cleanPrefecture = updatedPrefecture.trim();
    const cleanCategory = updatedCategory.trim();
    const cleanDescription =
      updatedDescription === null ? null : updatedDescription.trim();

    const result = await pool.query(
      "UPDATE spots SET (spot_name, prefecture, category, description) = ($1, $2, $3, $4) WHERE spot_id = $5 RETURNING *",
      [cleanSpotName, cleanPrefecture, cleanCategory, cleanDescription, id],
    );

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id))) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const deleteSpot = await pool.query(
      "DELETE FROM spots WHERE spot_id = $1 RETURNING *",
      [id],
    );

    if (deleteSpot.rows.length === 0) {
      return res.status(404).json({ error: "Spot not found" });
    }

    return res.status(200).json(deleteSpot.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router; //export routes
