const express = require("express");
const Item = require("../models/Item");

const router = express.Router();

// ADD ITEM
router.post("/add", async (req, res) => {
  try {
    const newItem = new Item(req.body);
    await newItem.save();
    res.json({ msg: "Item added successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error adding item" });
  }
});

// GET ALL ITEMS
router.get("/all", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching items" });
  }
});

// DELETE ITEM
router.delete("/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ msg: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting item" });
  }
});

module.exports = router;