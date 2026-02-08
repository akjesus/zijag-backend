import Expenses from '../models/Expenses.js';
import Sales from '../models/Sales.js';
import Income from '../models/Income.js';


// Get financial report
const getFinancialReport = async (req, res) => {
  try {
    const { startDate, endDate, reportType } = req.query;
    const start = new Date(startDate);
	const end = new Date(endDate);
	end.setHours(23, 59, 59, 999);
    if(reportType === 'summary') {
    const income = await Income.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end } } },
      { $group: { _id: null, totalIncome: { $sum: '$amount' } } }   
    ]);
    const expenses = await Expenses.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end } } },    
        { $group: { _id: null, totalExpenses: { $sum: '$amount' } } }
    ]);
    const totalSales = await Sales.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end } } },
      { $unwind: '$items' },
      { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }
    ]);
  
    const totalExpenses = expenses[0]?.totalExpenses || 0;
    const totalIncome = income[0]?.totalIncome || 0;
    const netProfit = (totalIncome + totalSales[0]?.totalAmount || 0) - totalExpenses;
    res.status(200).json({ type: 'Summary Financial Report', totalExpenses, totalIncome, totalSales: totalSales[0].totalAmount, netProfit, startDate, endDate, });
    }

    else {
        if(reportType === 'detailed') {
            const income = await Income.find({ createdAt: { $gte: start, $lte: end } });
            const expenses = await Expenses.find({ createdAt: { $gte: start, $lte: end } });
            const sales = await Sales.find({ createdAt: { $gte: start, $lte: end } });
            const totalIncome = income.reduce((sum, item) => sum + item.amount, 0) 
            const totalSales = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
            const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
            const netProfit = totalIncome + totalSales - totalExpenses;
            return res.status(200).json({ type: 'Detailed Financial Report', totalIncome, totalExpenses, totalSales,netProfit, startDate, endDate, income, expenses, sales });
        }
    }
    
  }
    catch (error) {
    res.status(500).json({ message: 'Failed to generate financial report', error: error.message });
  }
};


export default {
  getFinancialReport,
};
