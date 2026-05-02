const express = require('express');
const router = express.Router();
const { flights, routeGraph } = require('../data/flights');

// GET /api/flights — all flights
router.get('/', (req, res) => {
  res.json({ success: true, flights });
});

// GET /api/flights/routes — full route graph
router.get('/routes', (req, res) => {
  res.json({ success: true, routeGraph });
});

// GET /api/flights/search?from=Karachi&to=Dubai&date=2025-08-01
router.get('/search', (req, res) => {
  const { from, to, date } = req.query;

  if (!from || !to) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both "from" and "to" cities.',
    });
  }

  const availableRoutes = routeGraph[from];
  if (!availableRoutes || !availableRoutes.includes(to)) {
    return res.status(404).json({
      success: false,
      message: `No direct routes found from ${from} to ${to}.`,
    });
  }

  let results = flights.filter((f) => f.from === from && f.to === to);

  if (date) {
    results = results.filter((f) => f.date === date);
  }

  if (results.length === 0) {
    return res.status(404).json({
      success: false,
      message: 'No flights match your search.',
    });
  }

  res.json({ success: true, count: results.length, flights: results });
});

// GET /api/flights/:id — single flight
router.get('/:id', (req, res) => {
  const flight = flights.find((f) => f.id === req.params.id);

  if (!flight) {
    return res.status(404).json({ success: false, message: 'Flight not found.' });
  }

  res.json({ success: true, flight });
});

module.exports = router;