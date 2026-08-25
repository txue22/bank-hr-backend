const express = require('express')
const cors = require('cors')
require('dotenv').config()

const db = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const leaveRoutes = require('./routes/leaveRoutes')
const kpiRoutes = require('./routes/kpiRoutes')
const userRoutes = require('./routes/userRoutes')


const app = express()


app.use(cors())          
app.use(express.json())
app.use('/uploads', express.static('uploads'))
app.use('/api/auth', authRoutes)  
app.use('/api/leaves', leaveRoutes)
app.use('/api/kpi', kpiRoutes)
app.use('/api/users', userRoutes)


app.get('/', (req, res) => {
  res.send('Bank HR Backend API ກຳລັງເຮັດວຽກ ')
})


app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT NOW() AS current_time')
    res.json({ success: true, message: 'ເຊື່ອມຕໍ່ MySQL ສຳເລັດ!', data: rows[0] })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`🚀 Server ກຳລັງແລ່ນຢູ່ http://localhost:${PORT}`)
})