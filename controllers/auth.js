// Import express
const express = require("express");
// Create router
const router = express.Router();
// Import bcrypt
const bcrypt = require("bcrypt");
// Import User model (case-sensitive in WSL)
const User = require("../models/User");

// GET /auth/sign-up
router.get("/sign-up", (req, res) => {
  // Render sign-up form
  res.render("auth/sign-up");
});

// POST /auth/sign-up
router.post("/sign-up", async (req, res) => {
  // Read form data
  const { username, password, confirmPassword } = req.body;

  // Basic validation
  if (!username || !password) return res.redirect("/auth/sign-up");
  if (password !== confirmPassword) return res.redirect("/auth/sign-up");

  // Check if username already exists
  const existingUser = await User.findOne({ username });
  if (existingUser) return res.redirect("/auth/sign-up");

  // Hash password
  const hashedPassword = bcrypt.hashSync(password, 10);

  // Create user
  const newUser = await User.create({
    username,
    password: hashedPassword,
  });

  // Store safe user info in session (never store password)
  req.session.user = {
    _id: newUser._id.toString(),
    username: newUser.username,
  };

  // Redirect after signup
  res.redirect("/recipes");
});

// GET /auth/sign-in
router.get("/sign-in", (req, res) => {
  // Render sign-in form
  res.render("auth/sign-in");
});

// POST /auth/sign-in
router.post("/sign-in", async (req, res) => {
  // Read form data
  const { username, password } = req.body;

  // Find user by username
  const user = await User.findOne({ username });
  if (!user) return res.redirect("/auth/sign-in");

  // Compare passwords
  const passwordMatches = bcrypt.compareSync(password, user.password);
  if (!passwordMatches) return res.redirect("/auth/sign-in");

  // Store safe user info in session
  req.session.user = {
    _id: user._id.toString(),
    username: user.username,
  };

  // Redirect after login
  res.redirect("/recipes");
});

// GET /auth/sign-out
router.get("/sign-out", (req, res) => {
  // Destroy the session
  req.session.destroy(() => {
    // Redirect to sign-in
    res.redirect("/auth/sign-in");
  });
});

// Export router
module.exports = router;
