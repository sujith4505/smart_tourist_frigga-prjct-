const { Schema, model } = require('mongoose');
module.exports = model('Alert', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: ['sos', 'medical', 'theft', 'lost', 'other'], default: 'sos' },
  message: { type: String, maxlength: 300, default: '' },
  location: { lat: Number, lng: Number },
  status: { type: String, enum: ['active', 'resolved'], default: 'active' },
}, { timestamps: true }));
