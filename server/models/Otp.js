const { Schema, model } = require('mongoose');
const s = new Schema({ method: String, identifier: String, hash: String, attempts: { type: Number, default: 0 }, expiresAt: Date });
s.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
s.index({ method: 1, identifier: 1 }, { unique: true });
module.exports = model('Otp', s);
