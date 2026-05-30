const express = require('express')
const router = express.Router()
const db = require('../db')
const bcrypt = require('bcryptjs')

router.post('/register', (req, res) => {
  const { fullname, email, phone, password, role } = req.body

  const hash = bcrypt.hashSync(password, 10)

  const sql = 'INSERT INTO users (fullname, email, phone, password, role) VALUES (?,?,?,?,?)'
  db.query(sql, [fullname, email, phone, hash, role], (err) => {
    if (err) return res.json({ message: 'Email already exists' })
    res.json({ message: 'Registered successfully' })
  })
})


router.post('/login', (req, res) => {
  const { email, password } = req.body

  const sql = 'SELECT * FROM users WHERE email = ?'
  db.query(sql, [email], (err, results) => {
    if (err || results.length === 0)
      return res.json({ message: 'User not found' })

    const user = results[0]
    const match = bcrypt.compareSync(password, user.password)

    if (!match) return res.json({ message: 'Wrong password' })

    req.session.user = {
      user_id: user.user_id,
      fullname: user.fullname,
      role: user.role
    }
    res.json({ message: 'Login successful', user: req.session.user })
  })
})


router.post('/logout', (req, res) => {
  req.session.destroy()
  res.json({ message: 'Logged out' })
})


router.get('/me', (req, res) => {
  if (!req.session.user)
    return res.json({ message: 'Not logged in' })
  res.json(req.session.user)
})

module.exports = router