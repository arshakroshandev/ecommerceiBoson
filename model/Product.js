const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true },
    stock: { type: Number, default: 0 },
    unitPrice: { type: Number, required: true },
    image: { type: String },
    isDeleted: { type: Boolean, default: false },
  },
  { versionKey: false, timestamps: true },
);

module.exports = new mongoose.model("products", schema);
