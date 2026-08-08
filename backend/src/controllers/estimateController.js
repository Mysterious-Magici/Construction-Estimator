const { state } = require('../config/db');
const Estimate = require('../models/Estimate');
const { estimateRoom } = require('../services/civilCalculator');
const { parseProjectPrompt } = require('../services/aiService');
const { memoryStore, defaultMaterialRates } = require('../services/memoryStore');

function buildCostBreakdown(quantities, rates) {
  const items = [
    { key: 'cement', item: rates.cement.label, quantity: quantities.cementBags, unit: rates.cement.unit, rate: rates.cement.rate },
    { key: 'bricks', item: rates.bricks.label, quantity: quantities.bricksCount, unit: rates.bricks.unit, rate: rates.bricks.rate },
    { key: 'steel', item: rates.steel.label, quantity: quantities.steelKg, unit: rates.steel.unit, rate: rates.steel.rate },
    { key: 'sand', item: rates.sand.label, quantity: quantities.sandCft, unit: rates.sand.unit, rate: rates.sand.rate },
    { key: 'aggregate', item: rates.aggregate.label, quantity: quantities.aggregateCft, unit: rates.aggregate.unit, rate: rates.aggregate.rate },
  ];

  const costBreakdown = items.map(({ item, quantity, unit, rate }) => ({
    item,
    quantity,
    unit,
    rate,
    subtotal: Math.round(quantity * rate),
  }));

  const totalCost = costBreakdown.reduce((sum, i) => sum + i.subtotal, 0);
  return { costBreakdown, totalCost };
}

function mergeRates(customRates = {}) {
  const merged = JSON.parse(JSON.stringify(defaultMaterialRates));
  Object.keys(customRates || {}).forEach((key) => {
    if (merged[key] && typeof customRates[key] === 'number' && customRates[key] > 0) {
      merged[key].rate = customRates[key];
    }
  });
  return merged;
}

// POST /api/estimates/calculate  — manual dimension entry, no DB write
async function calculate(req, res) {
  try {
    const { length, width, height, unit, wallThickness, slabThickness, rates } = req.body;
    const { quantities } = estimateRoom({ length, width, height, unit, wallThickness, slabThickness });
    const { costBreakdown, totalCost } = buildCostBreakdown(quantities, mergeRates(rates));
    res.json({ quantities, costBreakdown, totalCost, currency: process.env.CURRENCY || 'INR' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// POST /api/estimates/parse-prompt — AI natural language -> dimensions
async function parsePrompt(req, res) {
  try {
    const { prompt } = req.body;
    const parsed = await parseProjectPrompt(prompt);
    res.json(parsed);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// POST /api/estimates — save an estimate
async function create(req, res) {
  try {
    const { projectName, length, width, height, unit, wallThickness, slabThickness, rates, source } = req.body;
    if (!projectName) return res.status(400).json({ error: 'projectName is required.' });

    const { quantities } = estimateRoom({ length, width, height, unit, wallThickness, slabThickness });
    const { costBreakdown, totalCost } = buildCostBreakdown(quantities, mergeRates(rates));

    const payload = {
      projectName,
      dimensions: { length, width, height, wallThickness, slabThickness, unit: unit || 'ft' },
      quantities,
      costBreakdown,
      totalCost,
      currency: process.env.CURRENCY || 'INR',
      source: source === 'ai-prompt' ? 'ai-prompt' : 'manual',
    };

    const doc = state.usingMongo ? await Estimate.create(payload) : memoryStore.estimates.create(payload);
    res.status(201).json(doc);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// GET /api/estimates — history list
async function getAll(req, res) {
  try {
    const docs = state.usingMongo
      ? await Estimate.find().sort({ createdAt: -1 })
      : memoryStore.estimates.findAll();
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /api/estimates/:id
async function getOne(req, res) {
  try {
    const doc = state.usingMongo
      ? await Estimate.findById(req.params.id)
      : memoryStore.estimates.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Estimate not found.' });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// DELETE /api/estimates/:id
async function remove(req, res) {
  try {
    const deleted = state.usingMongo
      ? await Estimate.findByIdAndDelete(req.params.id)
      : memoryStore.estimates.deleteById(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Estimate not found.' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { calculate, parsePrompt, create, getAll, getOne, remove };
