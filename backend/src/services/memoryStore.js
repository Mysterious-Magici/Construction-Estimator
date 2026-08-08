const { v4: uuidv4 } = require('uuid');

// A tiny in-memory "database" so the app runs immediately with zero setup.
// It mirrors the handful of operations the controllers need from Mongoose,
// so swapping to real MongoDB later (by setting MONGO_URI) requires no
// controller changes.

let estimates = [];

const memoryStore = {
  estimates: {
    create(data) {
      const doc = { _id: uuidv4(), createdAt: new Date(), ...data };
      estimates.unshift(doc);
      return doc;
    },
    findAll() {
      return [...estimates];
    },
    findById(id) {
      return estimates.find((e) => e._id === id) || null;
    },
    deleteById(id) {
      const before = estimates.length;
      estimates = estimates.filter((e) => e._id !== id);
      return estimates.length < before;
    },
  },
};

// Default material rates (INR), used to seed responses when MongoDB/Material
// collection isn't in use. Contractors can override these from the UI.
const defaultMaterialRates = {
  cement: { label: 'Cement (per bag, 50kg)', unit: 'bag', rate: 400 },
  bricks: { label: 'Bricks (per piece)', unit: 'piece', rate: 8 },
  steel: { label: 'Steel / Rebar (per kg)', unit: 'kg', rate: 65 },
  sand: { label: 'Sand (per cft)', unit: 'cft', rate: 55 },
  aggregate: { label: 'Aggregate / Gravel (per cft)', unit: 'cft', rate: 50 },
};

module.exports = { memoryStore, defaultMaterialRates };
