import express from 'express'
import inventoryController from '../controllers/inventoryController.js'
import authController from '../controllers/authController.js';

const { verifyToken, isAdmin } = authController;

const router = express.Router();
router.use(verifyToken);
router.post('/upload',  inventoryController.uploadInventory);
router.get('/',  inventoryController.getAllInventory);

router.use(isAdmin);
router.delete('/:id',  inventoryController.deleteInventory);
router.post('/',  inventoryController.createInventory);
router.put('/:id',  inventoryController.updateInventory);

export default router;