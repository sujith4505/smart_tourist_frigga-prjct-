const r = require('express').Router(), { protect } = require('../middleware/auth'), { body } = require('express-validator'), validate = require('../middleware/validate');
r.use('/auth', require('./auth'));
r.use('/me', protect, require('./me'));
r.use('/contacts', protect, require('./contacts'));
r.use('/alerts', protect, require('./alerts'));
r.use('/places', protect, require('./places'));
r.post('/chat', protect, body('message').trim().isLength({ min: 1, max: 300 }).withMessage('Message 1-300 chars'), validate, require('../controllers/chat').reply);
module.exports = r;
