const r = require('express').Router(), { body } = require('express-validator'), validate = require('../middleware/validate'), c = require('../controllers/auth');
const base = [
  body('method').isIn(['aadhaar', 'digitalId']).withMessage('Method must be aadhaar or digitalId'),
  body('identifier').customSanitizer(v => String(v || '').replace(/\s/g, '')).custom((v, { req }) =>
    req.body.method === 'aadhaar' ? /^[2-9]\d{11}$/.test(v) : /^[A-Za-z0-9]{8,16}$/.test(v)).withMessage('Enter a valid 12-digit Aadhaar number or an 8-16 character Digital ID'),
];
r.post('/send-otp', base, validate, c.sendOtp);
r.post('/login', [...base, body('otp').matches(/^\d{6}$/).withMessage('OTP must be 6 digits')], validate, c.login);
module.exports = r;
