const authController = require('../controllers/AuthController')
const router = require('express').Router()
const {authenticate} = require('../middlewares/authMiddleware')

router.post('/register', authController.register)
router.post('/login', authController.login)

router.get('/profile', authenticate, authController.profile)

router.post('/logout', authenticate, authController.logout)

router.post('/refresh', authController.refresh)


module.exports = router