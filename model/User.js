const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true },
    password: { type: String, required: true, trim: true },
    role: { type: String, enum: ["CUSTOMER", "ADMIN"], default: "CUSTOMER" },
    isDeleted: { type: Boolean, default: false },
  },
  { versionKey: false, timestamps: true },
);

module.exports = new mongoose.model("users", schema);
