import Income from '../models/Income.js';

const addIncome = async (req, res) => {
    try {
        const { description, amount } = req.body;
        const userId = req.userId;
        const income = new Income({ description, amount, userId });
        const newIncome = await income.save();
        res.status(201).json({ message: 'Income added successfully', income: newIncome });
    } catch (error) {
        res.status(500).json({ message: 'Failed to add income', error: error.message });
    }   
};

const getAllIncome = async (req, res) => {
    try {
        const income = await Income.find().populate('userId', 'name');
        res.status(200).json(income);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to retrieve income', error: error.message });
    }
};

const deleteIncome = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedIncome = await Income.findByIdAndDelete(id);
        if (!deletedIncome) {
            return res.status(404).json({ message: 'Income not found' });
        }
        res.status(200).json({ message: 'Income deleted successfully', deletedIncome });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete income', error: error.message });
    }
};

const updateIncome = async (req, res) => {
    try {
        const { id } = req.params;
        const { description, amount } = req.body;
        const updatedIncome = await
            Income.findByIdAndUpdate(id, { description, amount }, { new: true });
        if (!updatedIncome) {
            return res.status(404).json({ message: 'Income not found' });
        }   
        res.status(200).json({ message: 'Income updated successfully', income: updatedIncome });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update income', error: error.message });
    }
};


export default {
    addIncome,
    getAllIncome,
    deleteIncome,
    updateIncome
}