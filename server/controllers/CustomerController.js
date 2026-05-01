const Customer = require("../models/Customer");

exports.create = async (req, res) => {
  res.json(await Customer.create(req.body));
};

exports.getAll = async (req, res) => {
  res.json(await Customer.find());
};

exports.update = async (req, res) => {
  res.json(await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.delete = async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};