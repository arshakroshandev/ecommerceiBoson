module.exports.restricTo = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ message: "You dont have the permission to do this action" });
    }
    next();
  };
};
