const express = require('express')
const router = express.Router()
const verifyToken = require('../middleware/authMiddleware')
const { getKpiRecords } = require('../controllers/kpiController')

router.get('/', verifyToken, getKpiRecords)

module.exports = router