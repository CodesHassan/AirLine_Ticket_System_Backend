// 0 = Available, 1 = Booked
// 5 rows x 6 columns = 30 seats per flight
// Columns map to: A B C D E F

function createSeatMap() {
  return [
    [0, 0, 0, 0, 0, 0], // Row 1
    [0, 0, 0, 0, 0, 0], // Row 2
    [0, 0, 0, 0, 0, 0], // Row 3
    [0, 0, 0, 0, 0, 0], // Row 4
    [0, 0, 0, 0, 0, 0], // Row 5
  ];
}

const seatMaps = {};

function getSeatMap(flightId) {
  if (!seatMaps[flightId]) {
    seatMaps[flightId] = createSeatMap();
  }
  return seatMaps[flightId];
}

function bookSeat(flightId, row, col) {
  const map = getSeatMap(flightId);

  if (row < 0 || row >= map.length || col < 0 || col >= map[0].length) {
    return { success: false, message: 'Invalid seat position.' };
  }

  if (map[row][col] === 1) {
    return { success: false, message: 'Seat is already booked.' };
  }

  map[row][col] = 1;
  return {
    success: true,
    message: `Seat Row ${row + 1}${String.fromCharCode(65 + col)} booked!`,
  };
}

function releaseSeat(flightId, row, col) {
  const map = getSeatMap(flightId);

  if (row < 0 || row >= map.length || col < 0 || col >= map[0].length) {
    return { success: false, message: 'Invalid seat position.' };
  }

  if (map[row][col] === 0) {
    return { success: false, message: 'Seat is already available.' };
  }

  map[row][col] = 0;
  return { success: true, message: 'Seat released.' };
}

module.exports = { getSeatMap, bookSeat, releaseSeat };