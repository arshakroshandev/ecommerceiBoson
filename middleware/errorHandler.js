module.exports.globalErrorHandler = async (error, req, res, next) => {
  //handle errors with staus code error message (like mongoose validation, unique, jwt error)
  if (error.code === 11000) {
    return res.status(400).json({
      message: `Duplicate value ${Object.keys(error.keyValue)}`,
    });
  }
  return res.status(500).json({ message: "Internal server error", error });
};
