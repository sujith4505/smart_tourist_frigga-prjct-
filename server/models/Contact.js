const { Schema, model } = require('mongoose');
module.exports = model('Contact', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true },
  relation: { type: String, default: 'Family', trim: true },
}, { timestamps: true }));
