import express from 'express';
import menu from '../data/menu.js';
import { index, show, create } from '../controllers/pizzas.js';

const router = express.Router();



// INDEX localhost:3000/pizzas/
router.get('/', index);

// SHOW localhost:3000/pizzas/:id
router.get('/:id', show);

// CREATE localhost:3000/pizzas
router.post('', create)

export default router;