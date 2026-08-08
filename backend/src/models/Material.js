const mongoose = require('mongoose');

const MaterialSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true }, // e.g. 'cement', 'bricks'
  label: { type: String, required: true },
  unit: { type: String, required: true }, // e.g. 'bag', 'piece', 'kg', 'cft'
  rate: { type: Number, required: true }, // price per unit
  currency: { type: String, default: 'INR' },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Material', MaterialSchema);
