const express = require("express");
const Restaurant = require("../models/Restaurant");

const router = express.Router();

/**
 * GET /restaurants
 * - no sortBy: return all columns
 * - ?sortBy=ASC|DESC: return id, cuisines, name, city, restaurant_id and sort by restaurant_id
 */
router.get("/", async (req, res) => {
  try {
    const { sortBy } = req.query;

    // No query param => return full docs
    if (!sortBy) {
      const restaurants = await Restaurant.find({});
      return res.json(restaurants);
    }

    const sortUpper = String(sortBy).toUpperCase();
    const sortDirection = sortUpper === "DESC" ? -1 : 1;

    const docs = await Restaurant.find(
      {},
      { _id: 1, cuisine: 1, name: 1, "address.city": 1, restaurant_id: 1 }
    ).sort({ restaurant_id: sortDirection });

    const formatted = docs.map((d) => ({
      id: d._id,
      cuisines: d.cuisine,
      name: d.name,
      city: d.address?.city ?? null,
      restaurant_id: d.restaurant_id,
    }));

    return res.json(formatted);
  } catch (err) {
    return res.status(500).json({ error: "Server error", details: err.message });
  }
});

/**
 * GET /restaurants/cuisine/:cuisine
 * Return all restaurant details by cuisine (full documents)
 */
router.get("/cuisine/:cuisine", async (req, res) => {
  try {
    const { cuisine } = req.params;
    const docs = await Restaurant.find({ cuisine });
    return res.json(docs);
  } catch (err) {
    return res.status(500).json({ error: "Server error", details: err.message });
  }
});

/**
 * GET /restaurants/Delicatessen (or any cuisine name)
 * - cuisine equals the param
 * - city not Brooklyn
 * - return cuisines, name, city (no id)
 * - sort by name ASC
 */
router.get("/:cuisineName", async (req, res) => {
  try {
    const { cuisineName } = req.params;

    const docs = await Restaurant.find(
      { cuisine: cuisineName, "address.city": { $ne: "Brooklyn" } },
      { _id: 0, cuisine: 1, name: 1, "address.city": 1 }
    ).sort({ name: 1 });

    const formatted = docs.map((d) => ({
      cuisines: d.cuisine,
      name: d.name,
      city: d.address?.city ?? null,
    }));

    return res.json(formatted);
  } catch (err) {
    return res.status(500).json({ error: "Server error", details: err.message });
  }
});

module.exports = router;
