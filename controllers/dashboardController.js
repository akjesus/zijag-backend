import User from "../models/User.js";
import Income from "../models/Income.js";
import Sales from "../models/Sales.js";
import Expenses from "../models/Expenses.js";

const getDashboardData = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('name email role createdAt lastLogin status avatar');

        // Calculate total income and total sales for the past week
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        const totalIncome = await Income.aggregate([
            { $match: { createdAt: { $gte: oneWeekAgo } } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);

        const totalSales = await Sales.aggregate([
            { $match: { createdAt: { $gte: oneWeekAgo } } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);

        const totalExpenses = await Expenses.aggregate([
            { $match: { createdAt: { $gte: oneWeekAgo } } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);
        res.status(200).json({
            totalUsers,
            recentUsers,
            totalIncome: totalIncome[0]?.total || 0,
            totalSales: totalSales[0]?.total || 0,
            totalExpenses: totalExpenses[0]?.total || 0
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve dashboard data', error: error.message });
    }
};

export default { getDashboardData };
