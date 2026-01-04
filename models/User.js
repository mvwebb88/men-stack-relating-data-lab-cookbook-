// Import mongoose
const mongoose = require("mongoose");

// Create schema shortcut
const Schema = mongoose.Schema;

// Define user schema
const userSchema = new Schema(
  {
    // Username used to sign in
    username: { type: String, required: true, unique: true, trim: true },
    // Store hashed password
    password: { type: String, required: true },
  },
  // Auto add createdAt / updatedAt
  { timestamps: true }
);

// Export User model
module.exports = mongoose.model("User", userSchema);

