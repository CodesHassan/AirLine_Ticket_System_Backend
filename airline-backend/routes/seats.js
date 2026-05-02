const express = require('express');
const router = express.Router();
const { getSeatMap, bookSeat, releaseSeat } = require('../data/seatMap');

// GET /api/seats/:flightId — get seat map with stats
router.get('/:flightId', (req, res) => {
  const { flightId } = req.params;
  const seatMap = getSeatMap(flightId);

  let available = 0;
  let booked = 0;

  seatMap.forEach((row) => {
    row.forEach((seat) => {
      seat === 0 ? available++ : booked++;
    });
  });

  res.json({
    success: true,
    flightId,
    seatMap,
    stats: { available, booked, total: available + booked },
  });
});

// POST /api/seats/book — body: { flightId, row, col }
router.post('/book', (req, res) => {
  const { flightId, row, col } = req.body;

  if (flightId === undefined || row === undefined || col === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Please provide flightId, row, and col.',
    });
  }

  const result = bookSeat(flightId, row, col);

  if (!result.success) {
    return res.status(409).json(result);
  }

  res.json(result);
});

// POST /api/seats/release — body: { flightId, row, col }
router.post('/release', (req, res) => {
  const { flightId, row, col } = req.body;

  if (flightId === undefined || row === undefined || col === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Please provide flightId, row, and col.',
    });
  }

  const result = releaseSeat(flightId, row, col);

  if (!result.success) {
    return res.status(400).json(result);
  }

  res.json(result);
});

module.exports = router;