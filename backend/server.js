const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const session = require('express-session')
require('dotenv').config()

const app = express()

app.use(cors({ origin: 'http://localhost:5173', credentials: true}))
app.use(express.json())
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}))

app.use('/api/auth',      require('./routes/auth'))
app.use('/api/buses',     require('./routes/buses'))
app.use('/api/routes',    require('./routes/routes'))
app.use('/api/schedules', require('./routes/schedules'))
app.use('/api/tickets',   require('./routes/tickets'))

app.listen(5000, () => console.log('Server running on port 5000'))
