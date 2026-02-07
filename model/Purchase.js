const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Types.ObjectId, ref: "users" },
    items: [
      {
        product: { type: mongoose.Types.ObjectId, ref: "products" },
        qty: { type: Number },
        amount: { type: Number },
      },
    ],
    netTotal: { type: Number },
    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "DELIVERED", "CANCELLED"],
    },
    isDeleted: { type: Boolean, default: false },
  },
  { versionKey: false, timestamps: true },
);

module.exports = new mongoose.model("purchases", schema);
