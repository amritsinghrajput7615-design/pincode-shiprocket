const express = require('express');
const router = express.Router();
const validatePincode = require('../middleware/validatePincode');
const { checkPincode } = require('../controllers/pincodeController');

router.get('/check-pincode', validatePincode, checkPincode);

module.exports = router;