const Product = require("../model/Product");

module.exports.getProducts = async (req, res, next) => {
  try {
    const condition = { isDeleted: false };

    const data = await Product.find(condition).sort({ name: 1 }).lean();
    return res.status(200).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.getProduct = async (req, res, next) => {
  try {
    const data = await Product.findById(req.params.id).lean();
    return res.status(200).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.createProduct = async (req, res, next) => {
  try {
    const data = await Product.create(req.body);
    return res.status(201).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.updateProduct = async (req, res, next) => {
  try {
    const data = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).lean();
    if (!data || data.isDeleted) {
      return res.status(404).json({ message: "No document found to update" });
    }
    return res.status(200).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.deleteProduct = async (req, res, next) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, { isDeleted: true });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
