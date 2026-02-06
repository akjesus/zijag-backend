import Expenses from "../models/Expenses.js";

const addExpense = async (req, res) => {
    try {
        const { description, amount } = req.body;   
        const userId = req.userId;
        const expense = new Expenses({ description, amount, userId });
        const newExpense = await expense.save();
        res.status(201).json({ message: 'Expense added successfully', expense: newExpense });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to add expense', error: error.message });
    }
}

const getAllExpenses = async (req, res) => {
    try {
        if(req.userRole === 'admin' || req.userRole === 'superadmin') { 
            const expenses = await Expenses.find().populate('userId', 'name');
            return res.status(200).json(expenses);
        } else {
            const expenses = await Expenses.find({ userId: req.userId }).populate('userId', 'name');
            res.status(200).json(expenses);
        }
        
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve expenses', error: error.message });
    }
}

const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedExpense = await Expenses.findByIdAndDelete(id);
        if (!deletedExpense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.status(200).json({ message: 'Expense deleted successfully', deletedExpense });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to delete expense', error: error.message });
    }
}

const updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { description, amount } = req.body;
        const updatedExpense = await Expenses.findByIdAndUpdate(id, { description, amount }, { new: true });
        if (!updatedExpense) {
            return res.status(404).json({ message: 'Expense not found' });
        }
        res.status(200).json({ message: 'Expense updated successfully', expense: updatedExpense });
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to update expense', error: error.message });
    }
}
    

export default {
    addExpense,
    getAllExpenses,
    deleteExpense,
    updateExpense
}
