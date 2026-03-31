const mongoose = require("mongoose");

const GameSchema = new mongoose.Schema(
  {
    title: String,
    price: Number,
    image: String,
    description: String,
    category: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Game", GameSchema);