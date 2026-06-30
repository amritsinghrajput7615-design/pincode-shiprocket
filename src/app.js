const express = require('express');
const cors = require('cors');
const pincodeRoutes = require('./routes/pincodeRoutes');

const app = express();

app.use(express.json());

// Allow only your Shopify store domain in production
app.use(cors({
  origin: [
    "https://celfcare.in",
    "https://celfcare-2.myshopify.com"  // keep this too for dev
  ]
}));
app.use('/api', pincodeRoutes);

// Health check
app.get('/', (req, res) => res.json({ status: 'ok' }));

module.exports = app;