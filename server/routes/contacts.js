const r = require('express').Router(), { body } = require('express-validator'), validate = require('../middleware/validate'), c = require('../controllers/contact');
const v = [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('phone').trim().matches(/^[6-9]\d{9}$/).withMessage('Enter a valid 10-digit Indian mobile number'),
  body('relation').optional().trim().isLength({ max: 30 }).withMessage('Relation max 30 characters'),
];
r.get('/', c.list); r.post('/', v, validate, c.create); r.put('/:id', v, validate, c.update); r.delete('/:id', c.remove);
module.exports = r;
