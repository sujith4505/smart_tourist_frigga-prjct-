const Alert = require('../models/Alert'), ah = require('../middleware/asyncHandler');
const scope = u => u.role === 'admin' ? {} : { user: u._id };

exports.list = ah(async (req, res) => {
  const { status, type } = req.query, page = +req.query.page || 1, limit = +req.query.limit || 10;
  const f = { ...scope(req.user), ...(status && { status }), ...(type && { type }) };
  const [data, total] = await Promise.all([Alert.find(f).sort('-createdAt').skip((page - 1) * limit).limit(limit), Alert.countDocuments(f)]);
  res.json({ data, total, page, pages: Math.ceil(total / limit) || 1 });
});
exports.create = ah(async (req, res) => {
  const { type, message, location } = req.body;
  const alert = await Alert.create({ user: req.user._id, type, message, location });
  req.user.health = 'Emergency'; await req.user.save();
  res.status(201).json(alert);
});
exports.update = ah(async (req, res) => {
  const a = await Alert.findOneAndUpdate({ _id: req.params.id, ...scope(req.user) }, { status: req.body.status }, { new: true, runValidators: true });
  if (!a) return res.status(404).json({ message: 'Alert not found' });
  if (!(await Alert.exists({ user: a.user, status: 'active' }))) await require('../models/User').findByIdAndUpdate(a.user, { health: 'Normal' });
  res.json(a);
});
exports.remove = ah(async (req, res) => {
  const a = await Alert.findOneAndDelete({ _id: req.params.id, ...scope(req.user) });
  if (!a) return res.status(404).json({ message: 'Alert not found' });
  res.json({ message: 'Deleted' });
});
