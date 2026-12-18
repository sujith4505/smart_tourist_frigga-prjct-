const r = require('express').Router(), { body } = require('express-validator'), validate = require('../middleware/validate'), c = require('../controllers/me');
r.get('/', c.get);
r.patch('/', [body('health').optional().isIn(['Normal', 'Needs Attention', 'Emergency']), body('sharing').optional().isBoolean().toBoolean()], validate, c.update);
module.exports = r;
