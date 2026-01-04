// Load environment variables from .env
require("dotenv").config();

// Import packages
const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const session = require("express-session");
const methodOverride = require("method-override");

// Create express app
const app = express();

// Set port
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ MongoDB connection error:", err.message));

// Import controllers
const authController = require("./controllers/auth");
const recipesController = require("./controllers/recipes");
const pantryController = require("./controllers/pantryItems");

// Set view engine
app.set("view engine", "ejs");

// Request logger
app.use(morgan("dev"));

// Parse form data
app.use(express.urlencoded({ extended: false }));

// Allow PUT/DELETE in forms using ?_method=PUT
app.use(methodOverride("_method"));

// Serve static files from /public
app.use(express.static("public"));

// Session middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

// Make user available to ALL views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Home route
app.get("/", (req, res) => {
  // If logged in, go to recipes
  if (req.session.user) return res.redirect("/recipes");
  // If not logged in, go to sign-in
  res.redirect("/auth/sign-in");
});

// Mount routes
app.use("/auth", authController);
app.use("/recipes", recipesController);
app.use("/pantry", pantryController);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});


