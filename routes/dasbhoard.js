import dashboardController from "../controllers/dashboardController.js";
import authController from "../controllers/authController.js";

import express from 'express';
const {verifyToken} = authController;
const router = express.Router();

router.get('/', verifyToken, dashboardController.getDashboardData);

export default router;