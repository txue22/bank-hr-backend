const express = require('express')
const router = express.Router()
const { login } = require('../controllers/authController')

// POST /api/auth/login → ເອີ້ນຟັງຊັນ login ຈາກ authController
router.post('/login', login)

module.exports = router