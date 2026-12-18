const { validationResult } = require('express-validator');
module.exports = (req, res, next) => {
  const e = validationResult(req);
  if (e.isEmpty()) return next();
  res.status(422).json({ message: 'Validation failed', errors: e.array().map(x => ({ field: x.path, message: x.msg })) });
};
