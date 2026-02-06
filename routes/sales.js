import express from 'express'
import salesController from '../controllers/salesController.js'
import authController from '../controllers/authController.js';


const { verifyToken, isAdmin } = authController;
const router = express.Router();

router.use(verifyToken);
router.post('/', salesController.addSale);
router.get('/',  salesController.getAllSales);

router.use(isAdmin);
router.delete('/:id',  salesController.deleteSale);
router.put('/:id',  salesController.updateSale);

export default router;