const express = require('express');
const router = express.Router();
const { getCategories, createCategory, getItems, createItem, updateItem } = require('../controllers/menuController');
const authMiddleware = require('../middlewares/authMiddleware');

// Categories
router.get('/categories', authMiddleware, getCategories);
router.post('/categories', authMiddleware, createCategory);

// Items
router.get('/items', authMiddleware, getItems);
router.post('/items', authMiddleware, createItem);
router.put('/items/:id', authMiddleware, updateItem);

module.exports = router;
