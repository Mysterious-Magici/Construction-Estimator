require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, state } = require('./config/db');
const estimateRoutes = require('./routes/estimateRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    storage: state.usingMongo ? 'mongodb' : 'in-memory',
    time: new Date().toISOString(),
  });
});

app.use('/api/estimates', estimateRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Central error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error.' });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Construction Estimator API running on http://localhost:${PORT}`);
  });
});

module.exports = app;
