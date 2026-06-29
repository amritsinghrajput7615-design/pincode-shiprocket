const express = require('express');
const cors = require('cors');
const pincodeRoutes = require('./routes/pincodeRoutes');

const app = express();

app.use(express.json());

// Allow only your Shopify store domain in production
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",")
  : [];

app.use(cors({
  origin: allowedOrigins
}));

app.use('/api', pincodeRoutes);

// Health check
app.get('/', (req, res) => res.json({ status: 'ok' }));

module.exports = app;