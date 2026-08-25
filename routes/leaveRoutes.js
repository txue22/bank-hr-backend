const express = require('express')
const router = express.Router()
const verifyToken = require('../middleware/authMiddleware')
const {
  getLeaveRequests,
  getLeaveTypes,
  createLeaveRequest,
  updateLeaveStatus,
} = require('../controllers/leaveController')

router.get('/', verifyToken, getLeaveRequests)
router.get('/types', verifyToken, getLeaveTypes)
router.post('/', verifyToken, createLeaveRequest)
router.put('/:id/status', verifyToken, updateLeaveStatus)

module.exports = router