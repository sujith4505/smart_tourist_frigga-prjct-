const { Schema, model } = require('mongoose');
module.exports = model('Place', new Schema({
  name: { type: String, required: true, trim: true },
  state: { type: String, required: true, index: true },
  category: { type: String, enum: ['police', 'hospital', 'attraction', 'embassy'], required: true },
  description: { type: String, default: '' },
  lat: Number, lng: Number,
}, { timestamps: true }));
