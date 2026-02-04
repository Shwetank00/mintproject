const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatarColor: { type: String, default: "#10B981" }, // Default Mint Green
});

module.exports = mongoose.model("User", UserSchema);
