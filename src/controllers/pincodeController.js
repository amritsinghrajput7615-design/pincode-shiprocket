const { checkServiceability } = require('../services/shiprocketService');

async function checkPincode(req, res) {
  const { weight, cod } = req.query;
  const pincode = req.query.pincode || req.query.pin;

  try {
    const result = await checkServiceability(
      pincode,
      weight ? parseFloat(weight) : 0.5,
      cod === '1' ? 1 : 0
    );

    if (!result.serviceable) {
      return res.json({
        serviceable: false,
        available: false,
        message: 'Delivery not available at this pincode',
      });
    }

    // Format ETD date nicely: "2025-07-03 23:00:00" → "3 July 2025"
    const etdFormatted = result.etd
      ? new Date(result.etd).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : null;

    return res.json({
      serviceable: true,
      available: true,
      courier: result.courier,
      etd: etdFormatted,
      eta: etdFormatted,
      estimatedDays: result.estimatedDays,
      message: `Delivery by ${etdFormatted} via ${result.courier}`,
    });

  } catch (err) {
    console.error('Pincode check error:', err.message);
    return res.status(500).json({ error: 'Failed to check pincode. Try again.' });
  }
}

module.exports = { checkPincode };