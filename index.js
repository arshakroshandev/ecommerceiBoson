require("dotenv").config();
const express = require("express");
const { connectDb } = require("./config/dbConfig");
const { authToken } = require("./middleware/authToken");
const { globalErrorHandler } = require("./middleware/errorHandler");
const app = express();

app.use(express.json());

connectDb();
app.use("/health", (req, res) => {
  res.send("OK");
});
app.use("/user", require("./routes/userRoutes"));
app.use("/products", require("./routes/productRoutes"));
app.use("/purchase", authToken, require("./routes/purchaseRoutes"));

app.use(globalErrorHandler);

app.listen(process.env.PORT || 3000, () =>
  console.log("Server running on", process.env.PORT || 3000),
);
