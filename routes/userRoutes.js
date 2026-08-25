const express = require('express')
const router = express.Router()
const multer = require('multer')
const verifyToken = require('../middleware/authMiddleware')
const { updateProfile } = require('../controllers/userController')

// ຕັ້ງຄ່າ multer: ບອກວ່າໄຟລ໌ຮູບຈະຖືກເກັບໄວ້ໂຟນເດີໃດ ແລະຕັ້ງຊື່ແນວໃດ
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    // ຕັ້ງຊື່ໄຟລ໌ໃໝ່ ບໍ່ໃຫ້ຊ້ຳກັນ: user-<id>-<ເວລາປັດຈຸບັນ>.<ນາມສະກຸນໄຟລ໌>
    const ext = file.originalname.split('.').pop()
    cb(null, `user-${req.user.id}-${Date.now()}.${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // ຈຳກັດ 5MB
  fileFilter: (req, file, cb) => {
    // ຮັບແຕ່ໄຟລ໌ຮູບພາບເທົ່ານັ້ນ
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('ອະນຸຍາດແຕ່ໄຟລ໌ຮູບພາບເທົ່ານັ້ນ'))
    }
  },
})

// verifyToken ຕ້ອງມາກ່ອນ upload.single ຍ້ອນ multer ຕ້ອງໃຊ້ req.user.id (ຈາກ Token) ຕັ້ງຊື່ໄຟລ໌
router.put('/me', verifyToken, upload.single('avatar'), updateProfile)

module.exports = router