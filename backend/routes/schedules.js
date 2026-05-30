const express = require('express')
const router = express.Router()
const db = require('../db')

// GET ALL SCHEDULES (with bus and route info)
router.get('/', (req, res) => {
  const sql = `
    SELECT s.sch_id, b.plate_number, r.source, r.destination, r.price, s.departure_time
    FROM schedule s
    JOIN buses b ON s.bus_id = b.bus_id
    JOIN routes r ON s.route_id = r.route_id
  `
  db.query(sql, (err, results) => {
    if (err) return res.json({ message: 'Error fetching schedules' })
    res.json(results)
  })
})

// ADD SCHEDULE
router.post('/', (req, res) => {
  const { bus_id, route_id, departure_time } = req.body

  const sql = 'INSERT INTO schedule (bus_id, route_id, departure_time) VALUES (?,?,?)'
  db.query(sql, [bus_id, route_id, departure_time], (err) => {
    if (err) return res.json({ message: 'Error adding schedule' })
    res.json({ message: 'Schedule added successfully' })
  })
})

// UPDATE SCHEDULE
router.put('/:id', (req, res) => {
  const { bus_id, route_id, departure_time } = req.body

  const sql = 'UPDATE schedule SET bus_id=?, route_id=?, departure_time=? WHERE sch_id=?'
  db.query(sql, [bus_id, route_id, departure_time, req.params.id], (err) => {
    if (err) return res.json({ message: 'Error updating schedule' })
    res.json({ message: 'Schedule updated successfully' })
  })
})

// DELETE SCHEDULE
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM schedule WHERE sch_id=?', [req.params.id], (err) => {
    if (err) return res.json({ message: 'Error deleting schedule' })
    res.json({ message: 'Schedule deleted successfully' })
  })
})

module.exports = router