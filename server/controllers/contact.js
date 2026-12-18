const Contact = require('../models/Contact'), ah = require('../middleware/asyncHandler');
exports.list = ah(async (req, res) => res.json(await Contact.find({ user: req.user._id }).sort('name')));
exports.create = ah(async (req, res) => {
  if ((await Contact.countDocuments({ user: req.user._id })) >= 10) return res.status(400).json({ message: 'Maximum 10 contacts allowed' });
  const { name, phone, relation } = req.body;
  res.status(201).json(await Contact.create({ user: req.user._id, name, phone, relation }));
});
exports.update = ah(async (req, res) => {
  const { name, phone, relation } = req.body;
  const c = await Contact.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { name, phone, relation }, { new: true, runValidators: true });
  c ? res.json(c) : res.status(404).json({ message: 'Contact not found' });
});
exports.remove = ah(async (req, res) => {
  const c = await Contact.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  c ? res.json({ message: 'Deleted' }) : res.status(404).json({ message: 'Contact not found' });
});
