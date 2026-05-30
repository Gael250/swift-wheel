const express = require('express')
const router = express.Router()
const db = require('../db')


router.get('/', (req, res) => {
  db.query('SELECT * FROM buses', (err, results) => {
    if (err) return res.json({ message: 'Error fetching buses' })
    res.json(results)
  })
})


router.post('/', (req, res) => {
  const { plate_number, total_seats } = req.body

  const sql = 'INSERT INTO buses (plate_number, total_seats) VALUES (?,?)'
  db.query(sql, [plate_number, total_seats], (err) => {
    if (err) return res.json({ message: 'Error adding bus' })
    res.json({ message: 'Bus added successfully' })
  })
})


router.put('/:id', (req, res) => {
  const { plate_number, total_seats } = req.body

  const sql = 'UPDATE buses SET plate_number=?, total_seats=? WHERE bus_id=?'
  db.query(sql, [plate_number, total_seats, req.params.id], (err) => {
    if (err) return res.json({ message: 'Error updating bus' })
    res.json({ message: 'Bus updated successfully' })
  })
})


router.delete('/:id', (req, res) => {
  db.query('DELETE FROM buses WHERE bus_id=?', [req.params.id], (err) => {
    if (err) return res.json({ message: 'Error deleting bus' })
    res.json({ message: 'Bus deleted successfully' })
  })
})

module.exports = router