const express = require('express')
const router = express.Router()
const db = require('../db')

// GET ALL TICKETS (with schedule, bus and route info)
router.get('/', (req, res) => {
  const sql = `
    SELECT t.ticket_id, t.customer_name, t.seat_number,
           r.source, r.destination, r.price,
           b.plate_number, s.departure_time
    FROM tickets t
    JOIN schedule s ON t.sch_id = s.sch_id
    JOIN buses b ON s.bus_id = b.bus_id
    JOIN routes r ON s.route_id = r.route_id
  `
  db.query(sql, (err, results) => {
    if (err) return res.json({ message: 'Error fetching tickets' })
    res.json(results)
  })
})

// BOOK TICKET
router.post('/', (req, res) => {
  const { customer_name, sch_id, seat_number } = req.body

  // Check if seat is already taken
  const check = 'SELECT * FROM tickets WHERE sch_id=? AND seat_number=?'
  db.query(check, [sch_id, seat_number], (err, results) => {
    if (results.length > 0)
      return res.json({ message: 'Seat already taken' })

    const sql = 'INSERT INTO tickets (customer_name, sch_id, seat_number) VALUES (?,?,?)'
    db.query(sql, [customer_name, sch_id, seat_number], (err) => {
      if (err) return res.json({ message: 'Error booking ticket' })
      res.json({ message: 'Ticket booked successfully' })
    })
  })
})

// DELETE TICKET
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM tickets WHERE ticket_id=?', [req.params.id], (err) => {
    if (err) return res.json({ message: 'Error deleting ticket' })
    res.json({ message: 'Ticket deleted successfully' })
  })
})

module.exports = router