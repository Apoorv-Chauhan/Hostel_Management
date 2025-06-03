import express from 'express';
import protect from '../utils/authMiddleware.js';
import addItem from '../controllers/kitchenInventory/addItem.js';
import deleteItem from '../controllers/kitchenInventory/deleteItem.js';
import getAllItems from '../controllers/kitchenInventory/getAllItems.js';
import updateItem from '../controllers/kitchenInventory/updateItem.js';

const router = express.Router();
router.use(protect);
router.post('/add', addItem);
router.get('/', getAllItems);
router.put('/update/:id', updateItem);
router.delete('/delete/:id', deleteItem);

export default router;
