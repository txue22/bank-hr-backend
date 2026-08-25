const jwt = require('jsonwebtoken')

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'ກະລຸນາເຂົ້າສູ່ລະບົບກ່ອນ' })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Token ບໍ່ຖືກຕ້ອງ ຫຼືໝົດອາຍຸ' })
  }
}

module.exports = verifyToken