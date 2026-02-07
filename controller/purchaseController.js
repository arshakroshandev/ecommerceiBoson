const { default: mongoose } = require("mongoose");
const Purchase = require("../model/Purchase");

module.exports.getPurchases = async (req, res, next) => {
  try {
    const condition = { isDeleted: false };
    if (req.query.userId) {
      condition.user = new mongoose.Types.ObjectId(req.query.userId);
    }

    const data = await Purchase.find(condition)
      .populate([
        { path: "user", select: "name email" },
        { path: "items.product" },
      ])
      .sort({ createdAt: -1 })
      .lean();
    return res.status(200).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.getPurchase = async (req, res, next) => {
  try {
    const data = await Purchase.findById(req.params.id)
      .populate([
        { path: "user", select: "name email" },
        { path: "items.product" },
      ])
      .lean();
    return res.status(200).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.createPurchase = async (req, res, next) => {
  try {
    req.body.user = req.user._id;
    const data = await Purchase.create(req.body);
    return res.status(201).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.updatePurchase = async (req, res, next) => {
  try {
    const data = await Purchase.findByIdAndUpdate(req.params.id, req.body, {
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

module.exports.deletePurchase = async (req, res, next) => {
  try {
    await Purchase.findByIdAndUpdate(req.params.id, { isDeleted: true });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
