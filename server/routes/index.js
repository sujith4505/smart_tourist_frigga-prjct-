const r = require('express').Router(), { protect } = require('../middleware/auth');
r.use('/auth', require('./auth'));
r.use('/me', protect, require('./me'));
r.use('/contacts', protect, require('./contacts'));
r.use('/alerts', protect, require('./alerts'));
r.use('/places', protect, require('./places'));
module.exports = r;