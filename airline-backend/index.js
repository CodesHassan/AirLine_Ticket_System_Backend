const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const flightRoutes = require('./routes/flights');
const seatRoutes = require('./routes/seats');
const bookingRoutes = require('./routes/bookings');

app.use('/api/flights', flightRoutes);
app.use('/api/seats', seatRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
  res.json({ message: '✈️ Airline Backend is Running!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});