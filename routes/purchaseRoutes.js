const express = require("express");
const router = express.Router();
const purchaseController = require("../controller/purchaseController");

router
  .route("/")
  .get(purchaseController.getPurchases)
  .post(purchaseController.createPurchase);

router
  .route("/:id")
  .get(purchaseController.getPurchase)
  .put(purchaseController.updatePurchase)
  .delete(purchaseController.deletePurchase);

module.exports = router;
