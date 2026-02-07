const User = require("../model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports.getUsers = async (req, res, next) => {
  try {
    const condition = { isDeleted: false };
    if (req.query.role) {
      condition.role = req.query.role;
    }

    const data = await User.find(condition).sort({ name: 1 }).lean();
    return res.status(200).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.getUser = async (req, res, next) => {
  try {
    const data = await User.findById(req.params.id).lean();
    return res.status(200).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.createUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and Password are required" });
    }

    req.body.password = await bcrypt.hash(password, 12);
    const data = await User.create(req.body);
    delete data.password;
    return res.status(201).json({ message: "success", data });
  } catch (err) {
    next(err);
  }
};

module.exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and Password are required" });
    }

    const data = await User.findOne({ email, isDeleted: false }).lean();

    const isPasswordCorrect = await bcrypt.compare(password, data.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Incorrect email or password" });
    }

    const token = jwt.sign(
      { id: data._id, role: data.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES },
    );

    delete data.password;
    return res.status(200).json({ message: "success", data, token });
  } catch (err) {
    next(err);
  }
};

module.exports.updateUser = async (req, res, next) => {
  try {
    const data = await User.findByIdAndUpdate(req.params.id, req.body, {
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

module.exports.deleteUser = async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { isDeleted: true });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
