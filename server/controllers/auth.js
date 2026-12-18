const bcrypt = require('bcryptjs'), jwt = require('jsonwebtoken'), crypto = require('crypto');
const User = require('../models/User'), Otp = require('../models/Otp'), ah = require('../middleware/asyncHandler');
const sign = u => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
// Aadhaar numbers are hashed before storage; Digital IDs are stored as given.
const identityOf = (m, id) => m === 'aadhaar' ? crypto.createHash('sha256').update(id).digest('hex') : id;

exports.sendOtp = ah(async (req, res) => {
  const { method, identifier } = req.body;
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  await Otp.findOneAndUpdate({ method, identifier }, { hash: await bcrypt.hash(otp, 8), attempts: 0, expiresAt: new Date(Date.now() + 5 * 60000) }, { upsert: true });
  const out = { message: 'OTP sent' };
  if (process.env.NODE_ENV !== 'production') out.devOtp = otp; // demo only: no SMS gateway
  res.json(out);
});

exports.login = ah(async (req, res) => {
  const { method, identifier, otp } = req.body;
  const rec = await Otp.findOne({ method, identifier });
  if (!rec || rec.expiresAt < new Date()) return res.status(400).json({ message: 'OTP expired or not requested' });
  if (rec.attempts >= 5) { await rec.deleteOne(); return res.status(429).json({ message: 'Too many attempts. Request a new OTP' }); }
  if (!(await bcrypt.compare(otp, rec.hash))) { rec.attempts++; await rec.save(); return res.status(401).json({ message: 'Invalid OTP' }); }
  await rec.deleteOne();
  const identity = identityOf(method, identifier);
  const user = (await User.findOne({ method, identity })) || (await User.create({ method, identity, name: 'Tourist ' + identifier.slice(-4) }));
  res.json({ token: sign(user), user });
});
