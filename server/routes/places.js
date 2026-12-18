const r = require('express').Router(), { body, query } = require('express-validator'), validate = require('../middleware/validate'), c = require('../controllers/place'), { adminOnly } = require('../middleware/auth'), states = require('../config/states');
const v = [body('name').trim().notEmpty(), body('state').isIn(states).withMessage('Unknown state'), body('category').isIn(['police', 'hospital', 'attraction', 'embassy']), body('lat').optional().isFloat({ min: -90, max: 90 }), body('lng').optional().isFloat({ min: -180, max: 180 })];
r.get('/states', c.states);
r.get('/nearby', [query('lat').isFloat(), query('lng').isFloat()], validate, c.nearby);
r.get('/', c.list);
r.post('/', adminOnly, v, validate, c.create); r.put('/:id', adminOnly, v, validate, c.update); r.delete('/:id', adminOnly, c.remove);
module.exports = r;
