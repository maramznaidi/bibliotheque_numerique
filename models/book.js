const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  category: String,
  fileUrl: String,  // link to PDF
  available: { type: Boolean, default: true }
});

module.exports = mongoose.model("Book", BookSchema);