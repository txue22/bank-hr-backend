const db = require('../config/db')

// GET /api/kpi — ດຶງຄະແນນ KPI ລາຍເດືອນ (ຂອງຕົນເອງ ຫຼືທຸກຄົນຖ້າເປັນ admin)
async function getKpiRecords(req, res) {
  try {
    let sql = `
      SELECT kr.id, kr.month, kr.year, kr.total_score, kr.notes, u.full_name AS employee_name
      FROM kpi_records kr
      JOIN users u ON kr.user_id = u.id
    `
    const params = []

    if (req.user.role !== 'admin') {
      sql += ' WHERE kr.user_id = ?'
      params.push(req.user.id)
    }

    sql += ' ORDER BY kr.year ASC, kr.month ASC'

    const [rows] = await db.query(sql, params)
    res.json({ success: true, data: rows })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { getKpiRecords }