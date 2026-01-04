// Import express
const express = require("express");
// Create router
const router = express.Router();
// Import model
const Recipe = require("../models/recipe");
// Import middleware
const isLoggedIn = require("../middleware/isLoggedIn");

// Convert ingredients string into array
function parseIngredients(str) {
  if (!str) return [];
  return str
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

// INDEX - list logged-in user's recipes
router.get("/", isLoggedIn, async (req, res) => {
  const recipes = await Recipe.find({ owner: req.session.user._id }).sort({ createdAt: -1 });
  res.render("recipes/index", { recipes });
});

// NEW - show form
router.get("/new", isLoggedIn, (req, res) => {
  res.render("recipes/new");
});

// CREATE - create recipe for logged-in user
router.post("/", isLoggedIn, async (req, res) => {
  const recipe = await Recipe.create({
    owner: req.session.user._id,
    title: req.body.title,
    description: req.body.description,
    ingredients: parseIngredients(req.body.ingredients),
    instructions: req.body.instructions,
    cookTimeMinutes: req.body.cookTimeMinutes ? Number(req.body.cookTimeMinutes) : undefined,
    image: req.body.image,
  });

  res.redirect(`/recipes/${recipe._id}`);
});

// SHOW - show one recipe if owned by user
router.get("/:id", isLoggedIn, async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) return res.redirect("/recipes");
  if (recipe.owner.toString() !== req.session.user._id) return res.redirect("/recipes");

  res.render("recipes/show", { recipe });
});

// EDIT - show edit form if owned by user
router.get("/:id/edit", isLoggedIn, async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) return res.redirect("/recipes");
  if (recipe.owner.toString() !== req.session.user._id) return res.redirect("/recipes");

  res.render("recipes/edit", { recipe });
});

// UPDATE - update recipe if owned by user
router.put("/:id", isLoggedIn, async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) return res.redirect("/recipes");
  if (recipe.owner.toString() !== req.session.user._id) return res.redirect("/recipes");

  recipe.title = req.body.title;
  recipe.description = req.body.description;
  recipe.ingredients = parseIngredients(req.body.ingredients);
  recipe.instructions = req.body.instructions;
  recipe.cookTimeMinutes = req.body.cookTimeMinutes ? Number(req.body.cookTimeMinutes) : undefined;
  recipe.image = req.body.image;

  await recipe.save();
  res.redirect(`/recipes/${recipe._id}`);
});

// DELETE - delete recipe if owned by user
router.delete("/:id", isLoggedIn, async (req, res) => {
  const recipe = await Recipe.findById(req.params.id);

  if (!recipe) return res.redirect("/recipes");
  if (recipe.owner.toString() !== req.session.user._id) return res.redirect("/recipes");

  await recipe.deleteOne();
  res.redirect("/recipes");
});

module.exports = router;

