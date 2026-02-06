import expensesController from "../controllers/expensesController.js";
import express from 'express';
import authController from "../controllers/authController.js";

const { verifyToken, isAdmin } = authController;
const router = express.Router();

router.use(verifyToken);
router.post('/',  expensesController.addExpense);
router.get('/',  expensesController.getAllExpenses);  

router.use(isAdmin);
router.delete('/:id',  expensesController.deleteExpense);
router.put('/:id',  expensesController.updateExpense);  

export default router;