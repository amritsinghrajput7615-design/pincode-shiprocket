const express = require('express');
const cors = require('cors');
const pincodeRoutes = require('./routes/pincodeRoutes');

const app = express();

app.use(express.json());

// Allow only your Shopify store domain in production
app.use(cors({
  origin: process.env.SHOPIFY_DOMAIN || '*',
}));

app.use('/api', pincodeRoutes);

// Health check
app.get('/', (req, res) => res.json({ status: 'ok' }));

module.exports = app;