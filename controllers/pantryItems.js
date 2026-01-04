// Import express
const express = require("express");
// Create router
const router = express.Router();
// Import model
const PantryItem = require("../models/pantryItem");
// Import middleware
const isLoggedIn = require("../middleware/isLoggedIn");

// INDEX - list logged-in user's pantry items
router.get("/", isLoggedIn, async (req, res) => {
  const items = await PantryItem.find({ owner: req.session.user._id }).sort({ createdAt: -1 });
  res.render("pantry/index", { items });
});

// NEW - show form
router.get("/new", isLoggedIn, (req, res) => {
  res.render("pantry/new");
});

// CREATE - create pantry item for logged-in user
router.post("/", isLoggedIn, async (req, res) => {
  const item = await PantryItem.create({
    owner: req.session.user._id,
    name: req.body.name,
    quantity: req.body.quantity ? Number(req.body.quantity) : 1,
    unit: req.body.unit,
    category: req.body.category,
  });

  res.redirect(`/pantry/${item._id}`);
});

// SHOW - show one item if owned by user
router.get("/:id", isLoggedIn, async (req, res) => {
  const item = await PantryItem.findById(req.params.id);

  if (!item) return res.redirect("/pantry");
  if (item.owner.toString() !== req.session.user._id) return res.redirect("/pantry");

  res.render("pantry/show", { item });
});

// EDIT - show edit form if owned by user
router.get("/:id/edit", isLoggedIn, async (req, res) => {
  const item = await PantryItem.findById(req.params.id);

  if (!item) return res.redirect("/pantry");
  if (item.owner.toString() !== req.session.user._id) return res.redirect("/pantry");

  res.render("pantry/edit", { item });
});

// UPDATE - update item if owned by user
router.put("/:id", isLoggedIn, async (req, res) => {
  const item = await PantryItem.findById(req.params.id);

  if (!item) return res.redirect("/pantry");
  if (item.owner.toString() !== req.session.user._id) return res.redirect("/pantry");

  item.name = req.body.name;
  item.quantity = req.body.quantity ? Number(req.body.quantity) : 1;
  item.unit = req.body.unit;
  item.category = req.body.category;

  await item.save();
  res.redirect(`/pantry/${item._id}`);
});

// DELETE - delete item if owned by user
router.delete("/:id", isLoggedIn, async (req, res) => {
  const item = await PantryItem.findById(req.params.id);

  if (!item) return res.redirect("/pantry");
  if (item.owner.toString() !== req.session.user._id) return res.redirect("/pantry");

  await item.deleteOne();
  res.redirect("/pantry");
});

module.exports = router;
