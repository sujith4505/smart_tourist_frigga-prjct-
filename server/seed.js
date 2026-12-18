require('dotenv').config();
const connect = require('./config/db'), Place = require('./models/Place'), User = require('./models/User');
const P = (state, category, name, lat, lng, description = '') => ({ state, category, name, lat, lng, description });
(async () => {
  await connect(); await Place.deleteMany({});
  await Place.insertMany([
    P('Delhi', 'police', 'Connaught Place Police Station', 28.6315, 77.2167), P('Delhi', 'hospital', 'AIIMS New Delhi', 28.5672, 77.21), P('Delhi', 'attraction', 'India Gate', 28.6129, 77.2295, 'War memorial and popular evening spot'), P('Delhi', 'attraction', 'Red Fort', 28.6562, 77.241, 'UNESCO World Heritage site'),
    P('Tamil Nadu', 'police', 'Marina Beach Police Station', 13.0418, 80.2768), P('Tamil Nadu', 'hospital', 'Rajiv Gandhi Government General Hospital', 13.0827, 80.2785), P('Tamil Nadu', 'attraction', 'Meenakshi Amman Temple', 9.9195, 78.1193, 'Historic temple in Madurai'), P('Tamil Nadu', 'attraction', 'Mahabalipuram Shore Temple', 12.6165, 80.1993),
    P('Goa', 'police', 'Panaji Police Station', 15.4989, 73.8278), P('Goa', 'hospital', 'Goa Medical College', 15.4589, 73.8337), P('Goa', 'attraction', 'Baga Beach', 15.5553, 73.7517, 'Busy beach - keep valuables close'),
    P('Kerala', 'attraction', 'Alleppey Backwaters', 9.4981, 76.3388, 'Houseboat cruises - use registered operators'), P('Kerala', 'hospital', 'Government Medical College Kochi', 10.0261, 76.3125, ''),
    P('Rajasthan', 'attraction', 'Amber Fort', 26.9855, 75.8513, 'Hilltop fort near Jaipur'), P('Rajasthan', 'police', 'Jaipur Tourist Police', 26.9124, 75.7873),
    P('Maharashtra', 'attraction', 'Gateway of India', 18.922, 72.8347), P('Maharashtra', 'hospital', 'JJ Hospital Mumbai', 18.9633, 72.8331),
  ]);
  await User.findOneAndUpdate({ method: 'digitalId', identity: 'ADMIN1234' }, { name: 'Admin', role: 'admin' }, { upsert: true });
  console.log('Seeded. Admin login: Digital ID ADMIN1234'); process.exit(0);
})();
