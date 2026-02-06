import reportController from '../controllers/reportController.js';
import express from 'express';

const router = express.Router();

router.get('/', reportController.getFinancialReport);

export default router;
