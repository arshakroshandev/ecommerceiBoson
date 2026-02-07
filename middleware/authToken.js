const jwt = require("jsonwebtoken");
const User = require("../model/User");

module.exports.authToken = async (req, res, next) => {
  try {
    if (
      !req.headers.authorization ||
      !req.headers.authorization.startsWith("Bearer")
    ) {
      return res.status(401).json({ message: "You are not loged in" });
    }

    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded?.id).lean();
    if (!user || user.isDeleted) {
      return res
        .status(401)
        .json({ message: "User belongs to this token does not exists" });
    }
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
