const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  pass: { type: String, required: true },
  isAdmin: { type: Boolean, default: false },
  favorite: { type: Array, default: [] },
});

const User = mongoose.model("User", userSchema);
module.exports = User;
