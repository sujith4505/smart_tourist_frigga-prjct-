const r = require('express').Router(), { body, query } = require('express-validator'), validate = require('../middleware/validate'), c = require('../controllers/alert');
r.get('/', [query('status').optional().isIn(['active', 'resolved']), query('type').optional().isIn(['sos', 'medical', 'theft', 'lost', 'other']), query('page').optional().isInt({ min: 1 })], validate, c.list);
r.post('/', [body('type').optional().isIn(['sos', 'medical', 'theft', 'lost', 'other']), body('message').optional().isLength({ max: 300 }), body('location.lat').optional().isFloat({ min: -90, max: 90 }), body('location.lng').optional().isFloat({ min: -180, max: 180 })], validate, c.create);
r.patch('/:id', body('status').isIn(['active', 'resolved']).withMessage('Status must be active or resolved'), validate, c.update);
r.delete('/:id', c.remove);
module.exports = r;
