// Import mongoose
const mongoose = require("mongoose");

// Make a shortcut to mongoose.Schema
const Schema = mongoose.Schema;

// Define the recipe schema
const recipeSchema = new Schema(
  {
    // Link recipe to the logged-in user
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    // Recipe title
    title: { type: String, required: true },
    // Optional description
    description: String,
    // Ingredients list (simple array of strings)
    ingredients: [{ type: String }],
    // Instructions
    instructions: { type: String, required: true },
    // Optional cooking time
    cookTimeMinutes: Number,
    // Optional image url
    image: String,
  },
  { timestamps: true }
);

// Export model
module.exports = mongoose.model("Recipe", recipeSchema);
