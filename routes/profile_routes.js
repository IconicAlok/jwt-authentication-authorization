const express = require('express')
const { getProfile, updateProfile } = require('../controllers/profile_controller')
const authMiddleware = require('../middlewares/auth_middleware')
const profileRoutes = express.Router()

profileRoutes.get('/', authMiddleware, getProfile)
profileRoutes.put('/update', authMiddleware, updateProfile)

module.exports = profileRoutes