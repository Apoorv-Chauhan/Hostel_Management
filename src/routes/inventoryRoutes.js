import express from 'express';
import protect from '../utils/authMiddleware.js';
import addItem from '../controllers/food&Kitchen/kitchenInventory/addItem.js';
import deleteItem from '../controllers/food&Kitchen/kitchenInventory/deleteItem.js';
import getAllItems from '../controllers/food&Kitchen/kitchenInventory/getAllItems.js';
import updateItem from '../controllers/food&Kitchen/kitchenInventory/updateItem.js';

const router = express.Router();
router.use(protect);
router.post('/add', addItem);
router.get('/', getAllItems);
router.put('/update/:id', updateItem);
router.delete('/delete/:id', deleteItem);

export default router;
