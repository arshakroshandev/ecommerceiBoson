const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");
const { authToken } = require("../middleware/authToken");

router.route("/login").post(userController.login);
router
  .route("/")
  .get(authToken, userController.getUsers)
  .post(userController.createUser);

router
  .route("/:id")
  .get(userController.getUser)
  .put(authToken, userController.updateUser)
  .delete(authToken, userController.deleteUser);

module.exports = router;
