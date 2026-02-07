const mongoose = require("mongoose");

module.exports.connectDb = async () => {
  try {
    await mongoose
      .connect(process.env.DB_URL, { dbName: process.env.DB_NAME })
      .then(() => console.log("Connected to DB", process.env.DB_NAME))
      .catch((err) => console.log("Failed to connect to DB", err));
  } catch (error) {
    console.log("Failed to connect DB", error);
  }
};
