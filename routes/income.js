import incomeController from "../controllers/incomeController.js";
import express from "express";
import authController from "../controllers/authController.js";

const router = express.Router();

const {verifyToken, isAdmin} = authController;
router.post('/', verifyToken, incomeController.addIncome);
router.get('/',  verifyToken, incomeController.getAllIncome);
router.delete('/:id', verifyToken, isAdmin, incomeController.deleteIncome);
router.put('/:id', verifyToken, isAdmin, incomeController.updateIncome);

export default router;