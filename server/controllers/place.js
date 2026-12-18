const Place = require('../models/Place'), states = require('../config/states'), ah = require('../middleware/asyncHandler');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const km = (a, b, c, d) => { const r = x => x * Math.PI / 180, h = Math.sin(r(c - a) / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(r(d - b) / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };

exports.states = (req, res) => res.json(states);
exports.list = ah(async (req, res) => {
  const { state, category, q } = req.query, page = +req.query.page || 1, limit = +req.query.limit || 10;
  const f = { ...(state && { state }), ...(category && { category }), ...(q && { name: new RegExp(esc(q), 'i') }) };
  const [data, total] = await Promise.all([Place.find(f).sort('name').skip((page - 1) * limit).limit(limit), Place.countDocuments(f)]);
  res.json({ data, total, page, pages: Math.ceil(total / limit) || 1 });
});
exports.nearby = ah(async (req, res) => {
  const lat = +req.query.lat, lng = +req.query.lng, out = {};
  for (const c of ['police', 'hospital']) {
    const near = (await Place.find({ category: c, lat: { $ne: null } })).map(p => ({ name: p.name, km: +km(lat, lng, p.lat, p.lng).toFixed(1) })).sort((a, b) => a.km - b.km)[0];
    out[c] = near || null;
  }
  res.json(out);
});
exports.create = ah(async (req, res) => res.status(201).json(await Place.create(req.body)));
exports.update = ah(async (req, res) => {
  const p = await Place.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  p ? res.json(p) : res.status(404).json({ message: 'Place not found' });
});
exports.remove = ah(async (req, res) => {
  const p = await Place.findByIdAndDelete(req.params.id);
  p ? res.json({ message: 'Deleted' }) : res.status(404).json({ message: 'Place not found' });
});
