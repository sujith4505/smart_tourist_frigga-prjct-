require('dotenv').config();
const crypto = require('crypto');
const connect = require('./config/db'), Place = require('./models/Place'), User = require('./models/User');
const P = (state, category, name, lat, lng, description = '') => ({ state, category, name, lat, lng, description });
const police = (s, n, a, b) => P(s, 'police', n, a, b, 'Police station - dial 100 for emergencies');
const hosp = (s, n, a, b) => P(s, 'hospital', n, a, b, 'Hospital - dial 108 for an ambulance');
const sight = (s, n, a, b, d = '') => P(s, 'attraction', n, a, b, d);

const places = [
  police('Andaman and Nicobar Islands', 'Aberdeen Police Station, Port Blair', 11.6667, 92.7370), hosp('Andaman and Nicobar Islands', 'GB Pant Hospital, Port Blair', 11.6540, 92.7370), sight('Andaman and Nicobar Islands', 'Cellular Jail', 11.6735, 92.7478, 'Colonial-era prison and museum'), sight('Andaman and Nicobar Islands', 'Radhanagar Beach, Havelock', 11.9847, 92.9500, 'One of Asia\'s best beaches'),
  police('Andhra Pradesh', 'Tirupati East Police Station', 13.6288, 79.4192), hosp('Andhra Pradesh', 'Ruia Government General Hospital, Tirupati', 13.6330, 79.4200), sight('Andhra Pradesh', 'Tirumala Venkateswara Temple', 13.6833, 79.3474, 'Major pilgrimage site'), sight('Andhra Pradesh', 'RK Beach, Visakhapatnam', 17.7138, 83.3238),
  police('Arunachal Pradesh', 'Itanagar Police Station', 27.0844, 93.6053), hosp('Arunachal Pradesh', 'TRIHMS, Naharlagun', 27.0950, 93.6900), sight('Arunachal Pradesh', 'Tawang Monastery', 27.5860, 91.8590, 'Largest monastery in India'), sight('Arunachal Pradesh', 'Ziro Valley', 27.5450, 93.8300),
  police('Assam', 'Dispur Police Station, Guwahati', 26.1433, 91.7898), hosp('Assam', 'Gauhati Medical College Hospital', 26.1550, 91.7680), sight('Assam', 'Kamakhya Temple', 26.1664, 91.7059), sight('Assam', 'Kaziranga National Park', 26.5775, 93.1711, 'Home of the one-horned rhino'),
  police('Bihar', 'Gandhi Maidan Police Station, Patna', 25.6200, 85.1400), hosp('Bihar', 'Patna Medical College Hospital', 25.6208, 85.1494), sight('Bihar', 'Mahabodhi Temple, Bodh Gaya', 24.6958, 84.9913, 'UNESCO World Heritage site'), sight('Bihar', 'Nalanda Ruins', 25.1366, 85.4430),
  police('Chandigarh', 'Sector 17 Police Station', 30.7399, 76.7827), hosp('Chandigarh', 'PGIMER Chandigarh', 30.7649, 76.7760), sight('Chandigarh', 'Rock Garden', 30.7525, 76.8101), sight('Chandigarh', 'Sukhna Lake', 30.7421, 76.8188),
  police('Chhattisgarh', 'Kotwali Police Station, Raipur', 21.2400, 81.6300), hosp('Chhattisgarh', 'Dr B.R. Ambedkar Hospital, Raipur', 21.2370, 81.6360), sight('Chhattisgarh', 'Chitrakote Falls', 19.2070, 81.7000, 'Widest waterfall in India'), sight('Chhattisgarh', 'Sirpur Heritage Site', 21.3500, 82.1800),
  police('Dadra and Nagar Haveli and Daman and Diu', 'Daman Police Station', 20.4140, 72.8320), hosp('Dadra and Nagar Haveli and Daman and Diu', 'Vinoba Bhave Civil Hospital, Silvassa', 20.2760, 73.0100), sight('Dadra and Nagar Haveli and Daman and Diu', 'Moti Daman Fort', 20.4150, 72.8320), sight('Dadra and Nagar Haveli and Daman and Diu', 'Devka Beach', 20.4180, 72.8230),
  police('Delhi', 'Connaught Place Police Station', 28.6315, 77.2167), hosp('Delhi', 'AIIMS New Delhi', 28.5672, 77.2100), sight('Delhi', 'India Gate', 28.6129, 77.2295, 'War memorial and popular evening spot'), sight('Delhi', 'Red Fort', 28.6562, 77.2410, 'UNESCO World Heritage site'),
  police('Goa', 'Panaji Police Station', 15.4989, 73.8278), hosp('Goa', 'Goa Medical College, Bambolim', 15.4589, 73.8337), sight('Goa', 'Baga Beach', 15.5553, 73.7517, 'Busy beach - keep valuables close'), sight('Goa', 'Basilica of Bom Jesus', 15.5009, 73.9116),
  police('Gujarat', 'Ellisbridge Police Station, Ahmedabad', 23.0225, 72.5714), hosp('Gujarat', 'Ahmedabad Civil Hospital', 23.0530, 72.6030), sight('Gujarat', 'Statue of Unity', 21.8380, 73.7191), sight('Gujarat', 'Gir National Park', 21.1243, 70.8242, 'Home of the Asiatic lion'),
  police('Haryana', 'Civil Lines Police Station, Gurugram', 28.4595, 77.0266), hosp('Haryana', 'PGIMS Rohtak', 28.8830, 76.5900), sight('Haryana', 'Brahma Sarovar, Kurukshetra', 29.9640, 76.8350), sight('Haryana', 'Surajkund', 28.4985, 77.2870, 'Hosts the annual Crafts Mela'),
  police('Himachal Pradesh', 'Shimla Sadar Police Station', 31.1048, 77.1734), hosp('Himachal Pradesh', 'IGMC Shimla', 31.1010, 77.1650), sight('Himachal Pradesh', 'The Ridge, Shimla', 31.1048, 77.1734), sight('Himachal Pradesh', 'Rohtang Pass', 32.3716, 77.2466, 'Permit needed for vehicles'),
  police('Jammu and Kashmir', 'Kothibagh Police Station, Srinagar', 34.0730, 74.8120), hosp('Jammu and Kashmir', 'SMHS Hospital, Srinagar', 34.0700, 74.8150), sight('Jammu and Kashmir', 'Dal Lake', 34.1100, 74.8700), sight('Jammu and Kashmir', 'Gulmarg', 34.0484, 74.3805),
  police('Jharkhand', 'Kotwali Police Station, Ranchi', 23.3700, 85.3250), hosp('Jharkhand', 'RIMS Ranchi', 23.3960, 85.3340), sight('Jharkhand', 'Hundru Falls', 23.4500, 85.6670), sight('Jharkhand', 'Betla National Park', 23.8900, 84.1900),
  police('Karnataka', 'Cubbon Park Police Station, Bengaluru', 12.9760, 77.5960), hosp('Karnataka', 'Victoria Hospital, Bengaluru', 12.9630, 77.5740), sight('Karnataka', 'Mysore Palace', 12.3052, 76.6552), sight('Karnataka', 'Hampi', 15.3350, 76.4600, 'UNESCO World Heritage site'),
  police('Kerala', 'Fort Kochi Police Station', 9.9650, 76.2430), hosp('Kerala', 'Government Medical College Kochi', 10.0261, 76.3125), sight('Kerala', 'Alleppey Backwaters', 9.4981, 76.3388, 'Houseboat cruises - use registered operators'), sight('Kerala', 'Munnar Tea Gardens', 10.0889, 77.0595),
  police('Ladakh', 'Leh Police Station', 34.1650, 77.5800), hosp('Ladakh', 'SNM Hospital, Leh', 34.1630, 77.5830), sight('Ladakh', 'Leh Palace', 34.1647, 77.5850), sight('Ladakh', 'Pangong Lake', 33.7595, 78.6674, 'High altitude - acclimatise first'),
  police('Lakshadweep', 'Kavaratti Police Station', 10.5630, 72.6370), hosp('Lakshadweep', 'Indira Gandhi Hospital, Kavaratti', 10.5650, 72.6400), sight('Lakshadweep', 'Agatti Island', 10.8570, 72.1760), sight('Lakshadweep', 'Minicoy Lighthouse', 8.2800, 73.0500),
  police('Madhya Pradesh', 'TT Nagar Police Station, Bhopal', 23.2300, 77.4000), hosp('Madhya Pradesh', 'Hamidia Hospital, Bhopal', 23.2650, 77.3980), sight('Madhya Pradesh', 'Sanchi Stupa', 23.4793, 77.7399, 'UNESCO World Heritage site'), sight('Madhya Pradesh', 'Khajuraho Temples', 24.8318, 79.9199),
  police('Maharashtra', 'Colaba Police Station, Mumbai', 18.9150, 72.8250), hosp('Maharashtra', 'JJ Hospital Mumbai', 18.9633, 72.8331), sight('Maharashtra', 'Gateway of India', 18.9220, 72.8347), sight('Maharashtra', 'Ajanta Caves', 20.5519, 75.7033, 'UNESCO World Heritage site'),
  police('Manipur', 'Imphal Police Station', 24.8080, 93.9430), hosp('Manipur', 'RIMS Imphal', 24.8110, 93.9660), sight('Manipur', 'Loktak Lake', 24.5000, 93.8000, 'Famous for floating phumdis'), sight('Manipur', 'Kangla Fort', 24.8090, 93.9460),
  police('Meghalaya', 'Police Bazar Police Station, Shillong', 25.5780, 91.8830), hosp('Meghalaya', 'Shillong Civil Hospital', 25.5700, 91.8800), sight('Meghalaya', 'Living Root Bridges, Cherrapunji', 25.2600, 91.7300), sight('Meghalaya', 'Umiam Lake', 25.6500, 91.8970),
  police('Mizoram', 'Aizawl Police Station', 23.7270, 92.7170), hosp('Mizoram', 'Aizawl Civil Hospital', 23.7350, 92.7200), sight('Mizoram', 'Solomon\'s Temple, Aizawl', 23.7300, 92.7180), sight('Mizoram', 'Vantawng Falls', 23.5000, 92.9500),
  police('Nagaland', 'Kohima Police Station', 25.6700, 94.1080), hosp('Nagaland', 'Naga Hospital, Kohima', 25.6650, 94.1070), sight('Nagaland', 'Kisama Heritage Village', 25.6350, 94.1000, 'Venue of the Hornbill Festival'), sight('Nagaland', 'Dzukou Valley', 25.5500, 94.0500),
  police('Odisha', 'Capital Police Station, Bhubaneswar', 20.2700, 85.8300), hosp('Odisha', 'Capital Hospital, Bhubaneswar', 20.2640, 85.8240), sight('Odisha', 'Konark Sun Temple', 19.8876, 86.0945, 'UNESCO World Heritage site'), sight('Odisha', 'Jagannath Temple, Puri', 19.8049, 85.8180),
  police('Puducherry', 'Grand Bazaar Police Station', 11.9340, 79.8330), hosp('Puducherry', 'JIPMER Puducherry', 11.9530, 79.7970), sight('Puducherry', 'Promenade Beach', 11.9340, 79.8360), sight('Puducherry', 'Auroville Matrimandir', 12.0070, 79.8100),
  police('Punjab', 'Division B Police Station, Amritsar', 31.6190, 74.8760), hosp('Punjab', 'Guru Nanak Dev Hospital, Amritsar', 31.6380, 74.8640), sight('Punjab', 'Golden Temple', 31.6200, 74.8765), sight('Punjab', 'Jallianwala Bagh', 31.6206, 74.8800),
  police('Rajasthan', 'Jaipur Tourist Police', 26.9124, 75.7873), hosp('Rajasthan', 'SMS Hospital, Jaipur', 26.9050, 75.8180), sight('Rajasthan', 'Amber Fort', 26.9855, 75.8513, 'Hilltop fort near Jaipur'), sight('Rajasthan', 'Hawa Mahal', 26.9239, 75.8267),
  police('Sikkim', 'Gangtok Police Station', 27.3314, 88.6138), hosp('Sikkim', 'STNM Hospital, Gangtok', 27.3300, 88.6050), sight('Sikkim', 'Tsomgo Lake', 27.3750, 88.7630, 'Permit required'), sight('Sikkim', 'Rumtek Monastery', 27.2880, 88.5640),
  police('Tamil Nadu', 'Marina Beach Police Station, Chennai', 13.0418, 80.2768), police('Tamil Nadu', 'T. Nagar Police Station, Chennai', 13.0418, 80.2341), hosp('Tamil Nadu', 'Rajiv Gandhi Government General Hospital, Chennai', 13.0827, 80.2785), hosp('Tamil Nadu', 'Apollo Hospitals, Greams Road, Chennai', 13.0604, 80.2521), sight('Tamil Nadu', 'Meenakshi Amman Temple', 9.9195, 78.1193, 'Historic temple in Madurai'), sight('Tamil Nadu', 'Mahabalipuram Shore Temple', 12.6165, 80.1993),
  police('Telangana', 'Charminar Police Station, Hyderabad', 17.3610, 78.4750), hosp('Telangana', 'Osmania General Hospital, Hyderabad', 17.3710, 78.4740), sight('Telangana', 'Charminar', 17.3616, 78.4747), sight('Telangana', 'Golconda Fort', 17.3833, 78.4011),
  police('Tripura', 'Agartala West Police Station', 23.8310, 91.2800), hosp('Tripura', 'GB Pant Hospital, Agartala', 23.8460, 91.2680), sight('Tripura', 'Ujjayanta Palace', 23.8370, 91.2810), sight('Tripura', 'Neermahal', 23.5000, 91.3000),
  police('Uttar Pradesh', 'Dashashwamedh Police Station, Varanasi', 25.3070, 83.0100), hosp('Uttar Pradesh', 'Sir Sunderlal Hospital, BHU Varanasi', 25.2680, 82.9930), sight('Uttar Pradesh', 'Taj Mahal, Agra', 27.1751, 78.0421, 'UNESCO World Heritage site'), sight('Uttar Pradesh', 'Kashi Vishwanath Temple', 25.3109, 83.0107),
  police('Uttarakhand', 'Kotwali Police Station, Dehradun', 30.3220, 78.0400), hosp('Uttarakhand', 'Doon Hospital, Dehradun', 30.3250, 78.0450), sight('Uttarakhand', 'Laxman Jhula, Rishikesh', 30.1260, 78.3280), sight('Uttarakhand', 'Naini Lake, Nainital', 29.3919, 79.4542),
  police('West Bengal', 'Park Street Police Station, Kolkata', 22.5530, 88.3520), hosp('West Bengal', 'SSKM Hospital, Kolkata', 22.5390, 88.3440), sight('West Bengal', 'Victoria Memorial', 22.5448, 88.3426), sight('West Bengal', 'Howrah Bridge', 22.5851, 88.3468),
];

(async () => {
  await connect();
  await Place.bulkWrite(places.map(place => ({
    updateOne: {
      filter: { state: place.state, name: place.name, category: place.category },
      update: { $set: place },
      upsert: true,
    },
  })));
  const adminId = '234567890123'; // demo admin Aadhaar
  await User.findOneAndUpdate({ method: 'aadhaar', identity: crypto.createHash('sha256').update(adminId).digest('hex') }, { name: 'Admin', role: 'admin' }, { upsert: true });
  console.log(`Seeded ${places.length} places. Admin login: Aadhaar ${adminId}`); process.exit(0);
})();