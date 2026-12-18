require('dotenv').config();
const app = require('./app'), connect = require('./config/db');
connect().then(() => app.listen(process.env.PORT || 5000, () => console.log('API on :' + (process.env.PORT || 5000))))
  .catch(e => { console.error(e); process.exit(1); });
