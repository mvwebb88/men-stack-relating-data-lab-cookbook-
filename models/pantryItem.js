// Import mongoose
const mongoose = require("mongoose");

// Make a shortcut to mongoose.Schema
const Schema = mongoose.Schema;

// Define pantry item schema
const pantryItemSchema = new Schema(
  {
    // Link pantry item to the logged-in user
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    // Item name
    name: { type: String, required: true },
    // Quantity (optional)
    quantity: { type: Number, default: 1 },
    // Unit (optional)
    unit: String,
    // Category (optional)
    category: String,
  },
  { timestamps: true }
);

// Export model
module.exports = mongoose.model("PantryItem", pantryItemSchema);
