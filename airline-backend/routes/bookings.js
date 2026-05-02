const express = require('express');
const router = express.Router();
const { bookSeat, releaseSeat } = require('../data/seatMap');
const { flights } = require('../data/flights');

const bookings = [];
let bookingCounter = 1;

// POST /api/bookings — create a booking
// Body: { passengerId, passengerName, flightId, row, col }
router.post('/', (req, res) => {
  const { passengerId, passengerName, flightId, row, col } = req.body;

  if (!passengerId || !passengerName || !flightId || row === undefined || col === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Missing fields: passengerId, passengerName, flightId, row, col required.',
    });
  }

  const flight = flights.find((f) => f.id === flightId);
  if (!flight) {
    return res.status(404).json({ success: false, message: 'Flight not found.' });
  }

  const seatResult = bookSeat(flightId, row, col);
  if (!seatResult.success) {
    return res.status(409).json(seatResult);
  }

  const seatLabel = `${row + 1}${String.fromCharCode(65 + col)}`; // e.g. 2C

  const ticket = {
    bookingId: `BK${String(bookingCounter++).padStart(4, '0')}`,
    passengerId,
    passengerName,
    flightId,
    flightDetails: {
      airline: flight.airline,
      from: flight.from,
      to: flight.to,
      date: flight.date,
      departureTime: flight.departureTime,
    },
    seat: seatLabel,
    row,
    col,
    status: 'Confirmed',
    bookedAt: new Date().toISOString(),
  };

  bookings.push(ticket);

  res.status(201).json({
    success: true,
    message: '✈️ Booking confirmed!',
    ticket,
  });
});

// GET /api/bookings — all bookings
router.get('/', (req, res) => {
  res.json({ success: true, count: bookings.length, bookings });
});

// GET /api/bookings/:bookingId — single booking
router.get('/:bookingId', (req, res) => {
  const booking = bookings.find((b) => b.bookingId === req.params.bookingId);

  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }

  res.json({ success: true, booking });
});

// DELETE /api/bookings/:bookingId — cancel booking
router.delete('/:bookingId', (req, res) => {
  const index = bookings.findIndex((b) => b.bookingId === req.params.bookingId);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }

  const booking = bookings[index];
  releaseSeat(booking.flightId, booking.row, booking.col);
  bookings.splice(index, 1);

  res.json({
    success: true,
    message: `Booking ${booking.bookingId} cancelled and seat released.`,
  });
});

module.exports = router;