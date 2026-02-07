const express = require("express");
const router = express.Router();
const productController = require("../controller/productController");
const { authToken } = require("../middleware/authToken");
const { restricTo } = require("../middleware/restricTo");

router
  .route("/")
  .get(productController.getProducts)
  .post(authToken, restricTo("ADMIN"), productController.createProduct);

router
  .route("/:id")
  .get(productController.getProduct)
  .put(authToken, restricTo("ADMIN"), productController.updateProduct)
  .delete(authToken, restricTo("ADMIN"), productController.deleteProduct);

module.exports = router;
