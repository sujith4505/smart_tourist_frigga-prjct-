process.env.JWT_SECRET = 'test'; process.env.NODE_ENV = 'test';
const request = require('supertest'), mongoose = require('mongoose'), { MongoMemoryServer } = require('mongodb-memory-server'), app = require('../app'), Place = require('../models/Place');
let mongod, token;
beforeAll(async () => { mongod = await MongoMemoryServer.create(); await mongoose.connect(mongod.getUri()); });
afterAll(async () => { await mongoose.disconnect(); await mongod.stop(); });

describe('auth', () => {
  it('rejects an invalid Aadhaar', async () => {
    const r = await request(app).post('/api/auth/send-otp').send({ method: 'aadhaar', identifier: '123' });
    expect(r.status).toBe(422); expect(r.body.errors[0].field).toBe('identifier');
  });
  it('rejects a wrong OTP, accepts the right one', async () => {
    const s = await request(app).post('/api/auth/send-otp').send({ method: 'aadhaar', identifier: '2345 6789 0123' });
    expect(s.status).toBe(200);
    const bad = await request(app).post('/api/auth/login').send({ method: 'aadhaar', identifier: '234567890123', otp: '000000' });
    expect(bad.status).toBe(401);
    const ok = await request(app).post('/api/auth/login').send({ method: 'aadhaar', identifier: '234567890123', otp: s.body.devOtp });
    expect(ok.status).toBe(200); token = ok.body.token;
  });
  it('blocks protected routes without a token', async () => { expect((await request(app).get('/api/contacts')).status).toBe(401); });
});

describe('contacts CRUD', () => {
  const auth = () => ({ Authorization: 'Bearer ' + token });
  it('validates phone numbers', async () => {
    const r = await request(app).post('/api/contacts').set(auth()).send({ name: 'Asha', phone: '12345' });
    expect(r.status).toBe(422);
  });
  it('creates, updates and deletes', async () => {
    const c = await request(app).post('/api/contacts').set(auth()).send({ name: 'Asha', phone: '9876543210' });
    expect(c.status).toBe(201);
    const u = await request(app).put('/api/contacts/' + c.body._id).set(auth()).send({ name: 'Asha K', phone: '9876543210' });
    expect(u.body.name).toBe('Asha K');
    expect((await request(app).delete('/api/contacts/' + c.body._id).set(auth())).status).toBe(200);
  });
});

describe('places', () => {
  it('returns filtered and paginated places from the API', async () => {
    await Place.insertMany([
      { name: 'API Test Attraction Alpha', state: 'Goa', category: 'attraction' },
      { name: 'API Test Hospital', state: 'Goa', category: 'hospital' },
      { name: 'API Test Attraction Other State', state: 'Delhi', category: 'attraction' },
    ]);

    const r = await request(app).get('/api/places?state=Goa&category=attraction&page=1&limit=1')
      .set({ Authorization: 'Bearer ' + token });

    expect(r.status).toBe(200);
    expect(r.body).toMatchObject({ total: 1, page: 1, pages: 1 });
    expect(r.body.data).toHaveLength(1);
    expect(r.body.data[0]).toMatchObject({ name: 'API Test Attraction Alpha', state: 'Goa', category: 'attraction' });
  });
});

describe('alerts', () => {
  it('SOS sets health to Emergency; resolving resets it', async () => {
    const h = { Authorization: 'Bearer ' + token };
    const a = await request(app).post('/api/alerts').set(h).send({ type: 'sos' });
    expect((await request(app).get('/api/me').set(h)).body.health).toBe('Emergency');
    await request(app).patch('/api/alerts/' + a.body._id).set(h).send({ status: 'resolved' });
    expect((await request(app).get('/api/me').set(h)).body.health).toBe('Normal');
    const l = await request(app).get('/api/alerts?status=resolved').set(h);
    expect(l.body.total).toBe(1);
  });
});
