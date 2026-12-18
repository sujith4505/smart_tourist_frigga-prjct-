const ah = require('../middleware/asyncHandler');
exports.get = (req, res) => res.json(req.user);
exports.update = ah(async (req, res) => {
  ['health', 'sharing'].forEach(k => { if (req.body[k] !== undefined) req.user[k] = req.body[k]; });
  await req.user.save();
  res.json(req.user);
});
