function validatePincode(req, res, next) {
  const { pincode } = req.query;

  if (!pincode) {
    return res.status(400).json({ error: 'pincode query param is required' });
  }

  if (!/^\d{6}$/.test(pincode)) {
    return res.status(400).json({ error: 'pincode must be a 6-digit number' });
  }

  next();
}

module.exports = validatePincode;