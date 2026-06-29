require('dotenv').config();

const required = ['SR_EMAIL', 'SR_PASSWORD', 'WAREHOUSE_PINCODE'];

required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required env variable: ${key}`);
  }
});

module.exports = {
  PORT: process.env.PORT || 3000,
  SR_EMAIL: process.env.SR_EMAIL,
  SR_PASSWORD: process.env.SR_PASSWORD,
  WAREHOUSE_PINCODE: process.env.WAREHOUSE_PINCODE,
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS,
};