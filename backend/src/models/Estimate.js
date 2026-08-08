const mongoose = require('mongoose');

const EstimateSchema = new mongoose.Schema({
  projectName: { type: String, required: true, trim: true },
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
    wallThickness: Number,
    slabThickness: Number,
    unit: { type: String, default: 'ft' },
  },
  quantities: {
    cementBags: Number,
    bricksCount: Number,
    steelKg: Number,
    sandCft: Number,
    aggregateCft: Number,
  },
  costBreakdown: [
    {
      item: String,
      quantity: Number,
      unit: String,
      rate: Number,
      subtotal: Number,
    },
  ],
  totalCost: Number,
  currency: { type: String, default: 'INR' },
  source: { type: String, enum: ['manual', 'ai-prompt'], default: 'manual' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Estimate', EstimateSchema);
