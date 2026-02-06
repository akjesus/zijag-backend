
import express from 'express'
import authController from '../controllers/authController.js'

const router = express.Router()
const { verifyToken, isAdmin } = authController;


router.post('/register', authController.register)
router.post('/login', authController.login)
router.get('/users', verifyToken, isAdmin, authController.getAllUsers) 
router.delete('/users/:id', verifyToken, isAdmin, authController.deleteUser)
router.put('/users/:id', verifyToken, isAdmin, authController.updateUser)


export default router