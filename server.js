import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import morgan from 'morgan'
import fileupload from 'express-fileupload'
import authRoutes from './routes/auth.js'
import salesRoutes from './routes/sales.js'
import inventoryRoutes from './routes/inventory.js'
import expensesRoutes from './routes/expenses.js'
import incomeRoutes from './routes/income.js'
import reportRoutes from './routes/report.js'
import dashboardRoutes from './routes/dasbhoard.js'

dotenv.config({path: './.env'})

const app = express();
app.use(
  fileupload({
    createParentPath: true,
  }),
);
app.use(morgan('dev'))
app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/expenses', expensesRoutes);
app.use('/api/income', incomeRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.get("/", (req, res) => {
    res.json({ message: "Zijag App Backend is Running!" });
});



mongoose.connect(process.env.PROD_MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err))

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));





