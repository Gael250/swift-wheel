const express = require('express')
const router = express.Router()
const db = require('../db')

// GET ALL ROUTES
router.get('/', (req, res) => {
  db.query('SELECT * FROM routes', (err, results) => {
    if (err) return res.json({ message: 'Error fetching routes' })
    res.json(results)
  })
})

// ADD ROUTE
router.post('/', (req, res) => {
  const { source, destination, price } = req.body

  const sql = 'INSERT INTO routes (source, destination, price) VALUES (?,?,?)'
  db.query(sql, [source, destination, price], (err) => {
    if (err) return res.json({ message: 'Error adding route' })
    res.json({ message: 'Route added successfully' })
  })
})

// UPDATE ROUTE
router.put('/:id', (req, res) => {
  const { source, destination, price } = req.body

  const sql = 'UPDATE routes SET source=?, destination=?, price=? WHERE route_id=?'
  db.query(sql, [source, destination, price, req.params.id], (err) => {
    if (err) return res.json({ message: 'Error updating route' })
    res.json({ message: 'Route updated successfully' })
  })
})

// DELETE ROUTE
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM routes WHERE route_id=?', [req.params.id], (err) => {
    if (err) return res.json({ message: 'Error deleting route' })
    res.json({ message: 'Route deleted successfully' })
  })
})

module.exports = router