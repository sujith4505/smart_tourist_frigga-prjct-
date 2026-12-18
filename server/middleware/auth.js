const jwt = require('jsonwebtoken'), User = require('../models/User'), ah = require('./asyncHandler');
exports.protect = ah(async (req, res, next) => {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Bearer ')) return res.status(401).json({ message: 'Not authenticated' });
  let id;
  try { id = jwt.verify(h.slice(7), process.env.JWT_SECRET).id; } catch { return res.status(401).json({ message: 'Invalid or expired token' }); }
  req.user = await User.findById(id);
  if (!req.user) return res.status(401).json({ message: 'User no longer exists' });
  next();
});
exports.adminOnly = (req, res, next) => req.user.role === 'admin' ? next() : res.status(403).json({ message: 'Admin access required' });
