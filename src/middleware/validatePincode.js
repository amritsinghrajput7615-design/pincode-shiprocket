function validatePincode(req, res, next) {
  const pincode = req.query.pincode || req.query.pin;

  if (!pincode) {
    return res.status(400).json({ error: 'pincode or pin query param is required' });
  }

  if (!/^\d{6}$/.test(pincode)) {
    return res.status(400).json({ error: 'pincode must be a 6-digit number' });
  }

  // Attach the normalized pincode to req.query so the controller can use it
  req.query.pincode = pincode;
  
  next();
}

module.exports = validatePincode;