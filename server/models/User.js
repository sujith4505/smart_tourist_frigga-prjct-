const { Schema, model } = require('mongoose');
const s = new Schema({
  method: { type: String, enum: ['aadhaar', 'digitalId'], required: true },  method: { type: String, enum: ['aadhaar'], required: true },
  identity: { type: String, required: true },
  name: { type: String, default: 'Tourist' },
  role: { type: String, enum: ['tourist', 'admin'], default: 'tourist' },
  health: { type: String, enum: ['Normal', 'Needs Attention', 'Emergency'], default: 'Normal' },
  sharing: { type: Boolean, default: false },
}, { timestamps: true });
s.index({ method: 1, identity: 1 }, { unique: true });
module.exports = model('User', s);
