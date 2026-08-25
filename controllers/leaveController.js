const db = require('../config/db')

async function getLeaveRequests(req, res) {
  try {
    let sql = `
      SELECT lr.id, lr.start_date, lr.end_date, lr.total_days, lr.reason, lr.status, lr.created_at,
             lt.name AS leave_type, u.full_name AS employee_name
      FROM leave_requests lr
      JOIN leave_types lt ON lr.leave_type_id = lt.id
      JOIN users u ON lr.user_id = u.id
    `
    const params = []

    if (req.user.role !== 'admin') {
      sql += ' WHERE lr.user_id = ?'
      params.push(req.user.id)
    }

    sql += ' ORDER BY lr.created_at DESC'

    const [rows] = await db.query(sql, params)
    res.json({ success: true, data: rows })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

async function getLeaveTypes(req, res) {
  try {
    const [rows] = await db.query('SELECT id, name, max_days_per_year FROM leave_types')
    res.json({ success: true, data: rows })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

async function createLeaveRequest(req, res) {
  const { leave_type_id, start_date, end_date, reason } = req.body

  if (!leave_type_id || !start_date || !end_date || !reason) {
    return res.status(400).json({ success: false, message: 'ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບຖ້ວນ' })
  }

  try {
    const start = new Date(start_date)
    const end = new Date(end_date)
    const totalDays = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1

    if (totalDays < 1) {
      return res.status(400).json({ success: false, message: 'ວັນທີ່ເລີ່ມຕ້ອງບໍ່ຫຼັງວັນທີ່ສິ້ນສຸດ' })
    }

    await db.query(
      `INSERT INTO leave_requests (user_id, leave_type_id, start_date, end_date, total_days, reason)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, leave_type_id, start_date, end_date, totalDays, reason]
    )

    res.json({ success: true, message: 'ຍື່ນຄຳຮ້ອງລາພັກສຳເລັດແລ້ວ' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

async function updateLeaveStatus(req, res) {
  const { id } = req.params
  const { status } = req.body

  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'ທ່ານບໍ່ມີສິດອະນຸມັດຄຳຮ້ອງ' })
  }

  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ success: false, message: 'ສະຖານະບໍ່ຖືກຕ້ອງ' })
  }

  try {
    await db.query(
      'UPDATE leave_requests SET status = ?, approved_by = ?, approved_at = NOW() WHERE id = ?',
      [status, req.user.id, id]
    )
    res.json({ success: true, message: 'ອັບເດດສະຖານະສຳເລັດແລ້ວ' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { getLeaveRequests, getLeaveTypes, createLeaveRequest, updateLeaveStatus }