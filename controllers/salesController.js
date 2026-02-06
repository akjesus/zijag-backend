import Sales from '../models/Sales.js';
import Inventory from '../models/Inventory.js';

// Add a new sale
const addSale = async (req, res) => {
  try {
    const { items } = req.body; 
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Items must be a non-empty array' });
    }
    const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    const userId = req.userId;
    const sale = new Sales({ items, totalAmount, userId });
    const newSale = await sale.save();
    //reduce inventory quantities
    for (const item of items) {
      const inventoryItem = await Inventory.findById(item.id);
      if (inventoryItem) {
        if (inventoryItem.quantity < item.quantity) {
          return res.status(400).json({ message: `Not enough inventory for product: ${item.product}` });
        }   
        inventoryItem.quantity -= item.quantity;
        await inventoryItem.save();
      } else {
        console.warn(`Inventory item not found for product: ${item.product}`);
      } 
    }
    res.status(201).json({ message: 'Sale added successfully', sale: newSale });
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: 'Failed to add sale', error: error.message });
  }
};

// Get all sales
const getAllSales = async (req, res) => {
  try {
    const sales = await Sales.find().populate('userId', 'name');
    res.status(200).json(sales);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve sales', error: error.message });
  }
};

const deleteSale = async (req, res) => {
  try {
    const { id } = req.params;  
    const deletedSale = await Sales.findByIdAndDelete(id);
    if (!deletedSale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.status(200).json({ message: 'Sale deleted successfully', deletedSale });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete sale', error: error.message });
  } 
};

const updateSale = async (req, res) => {
  try {
    const { id } = req.params;
    const { product, quantity, price } = req.body;
    const total = quantity * price;

    const updatedSale = await Sales.findByIdAndUpdate(id, { product, quantity, price, total }, { new: true });
    if (!updatedSale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.status(200).json({ message: 'Sale updated successfully', sale: updatedSale });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update sale', error: error.message });
  }
};

export default {
  addSale,
  getAllSales,
  deleteSale,
  updateSale
};