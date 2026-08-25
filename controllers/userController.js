const db = require('../config/db')

// PUT /api/users/me — ແກ້ໄຂຂໍ້ມູນຂອງຕົນເອງ (ຊື່ + ຮູບໂປຣໄຟລ໌)
async function updateProfile(req, res) {
  const { full_name } = req.body

  if (!full_name || full_name.trim() === '') {
    return res.status(400).json({ success: false, message: 'ກະລຸນາປ້ອນຊື່' })
  }

  try {
    // ຖ້າມີການອັບໂຫຼດຮູບໃໝ່ (req.file ມາຈາກ multer) ໃຫ້ອັບເດດ avatar_url ນຳ
    if (req.file) {
      const avatarUrl = `/uploads/${req.file.filename}`
      await db.query('UPDATE users SET full_name = ?, avatar_url = ? WHERE id = ?', [
        full_name,
        avatarUrl,
        req.user.id,
      ])
    } else {
      // ຖ້າບໍ່ໄດ້ອັບໂຫຼດຮູບໃໝ່ ອັບເດດສະເພາະຊື່
      await db.query('UPDATE users SET full_name = ? WHERE id = ?', [full_name, req.user.id])
    }

    // ດຶງຂໍ້ມູນຫຼ້າສຸດກັບໄປໃຫ້ Frontend
    const [rows] = await db.query(
      'SELECT id, full_name, email, role, department, position, avatar_url FROM users WHERE id = ?',
      [req.user.id]
    )

    res.json({ success: true, message: 'ອັບເດດຂໍ້ມູນສຳເລັດແລ້ວ', user: rows[0] })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

module.exports = { updateProfile }