const mongoose = require('mongoose');

// Tracks which storage mode the app is running in, so controllers/services
// can decide whether to talk to Mongoose models or the in-memory store.
const state = { usingMongo: false };

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log('ℹ️  No MONGO_URI set — running with the built-in in-memory store.');
    console.log('   (Great for trying the app out. Set MONGO_URI in .env to persist data in MongoDB.)');
    state.usingMongo = false;
    return;
  }

  try {
    await mongoose.connect(uri);
    state.usingMongo = true;
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('⚠️  MongoDB connection failed, falling back to in-memory store:', err.message);
    state.usingMongo = false;
  }
}

module.exports = { connectDB, state };
