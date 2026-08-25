const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const db = require('../config/db')

async function login(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'ກະລຸນາປ້ອນ Email ແລະ Password' })
  }

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])

    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Email ຫຼື Password ບໍ່ຖືກຕ້ອງ' })
    }

    const user = rows[0]

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Email ຫຼື Password ບໍ່ຖືກຕ້ອງ' })
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    )

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
        department: user.department,
        position: user.position,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { login }