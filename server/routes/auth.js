const r = require('express').Router(), { body } = require('express-validator'), validate = require('../middleware/validate'), c = require('../controllers/auth');
const base = [
  body('method').equals('aadhaar').withMessage('Only Aadhaar login is supported'),
  body('identifier').customSanitizer(v => String(v || '').replace(/\s/g, ''))
    .matches(/^[2-9]\d{11}$/).withMessage('Enter a valid 12-digit Aadhaar number'),
];
r.post('/send-otp', base, validate, c.sendOtp);
r.post('/login', [...base, body('otp').matches(/^\d{6}$/).withMessage('OTP must be 6 digits')], validate, c.login);
module.exports = r;