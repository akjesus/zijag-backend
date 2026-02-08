import Inventory from "../models/Inventory.js";
import csvParser from 'csv-parser';
import stream from 'stream';

const getAllInventory = async (req, res)=> {
    try {
        const inventory = await Inventory.find().populate('userId', 'name');
        res.status(200).json(inventory);
    } catch (error) {
      res.status(500).json({ message: 'Failed to retrieve inventory', error: error.message });
    };

}


const createInventory = async (req, res) => {
    try {
        const { name, quantity, price } = req.body;
        const userId = req.userId;
        const newInventory = new Inventory({ name, quantity, price, userId   });
        await newInventory.save();
        res.status(201).json({ message: 'Inventory item created successfully', inventory: newInventory });
    } catch (error) {
        res.status(500).json({ message: 'Failed to create inventory item', error: error.message });
    }
};

const deleteInventory = async (req, res) => {
    try {
        const { id } = req.params;  
        const deletedInventory = await Inventory.findByIdAndDelete(id);
        if (!deletedInventory) {
            return res.status(404).json({ message: 'Inventory item not found' });
        }
        res.status(200).json({ message: 'Inventory item deleted successfully', deletedInventory });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete inventory item', error: error.message });
    }       
};



const uploadInventory = async (req, res) => {
    try {
        if (!req.files || !req.files.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const csvFile = req.files.file;
        const bufferStream = new stream.PassThrough();
        bufferStream.end(csvFile.data);

        const results = [];
        bufferStream
          .pipe(csvParser())
          .on('data', (row) => {
            const { name, quantity, price } = row;
            if (name && quantity && price) {
              results.push({ name, quantity: Number(quantity), price: Number(price) , userId: req.userId});
            }
          })
          .on('end', async () => {
            if (!results.length) {
              return res.status(400).json({ error: 'No valid inventory rows found in CSV' });
            }

            try {
              const insertedItems = await Inventory.insertMany(results);
              res.status(201).json(insertedItems);
            } catch (err) {
              res.status(500).json({ error: err.message });
            }
          })
          .on('error', (err) => {
            res.status(500).json({ error: `Failed to parse CSV: ${err.message}` });
          });
    } catch (err) {
      console.log(err.message);
      res.status(500).json({ error: err.message });
    }

}

const updateInventory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, quantity, price } = req.body;
        const updatedInventory = await Inventory.findByIdAndUpdate(id, { name, quantity, price }, { new: true });
        if (!updatedInventory) {
            return res.status(404).json({ message: 'Inventory item not found' });
        }
        res.status(200).json({ message: 'Inventory item updated successfully', inventory: updatedInventory });
    } catch (error) {   
        res.status(500).json({ message: 'Failed to update inventory item', error: error.message });
    }   
};


export default {
    getAllInventory,
    uploadInventory,
    deleteInventory,
    updateInventory,
    createInventory
}

