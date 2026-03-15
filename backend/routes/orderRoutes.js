const express = require('express');
const router = express.Router();
const { placeOrder, getActiveOrders, updateOrderItemStatus } = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');

// Customer placing order (no auth needed for customer session usually, but we can secure)
router.post('/place', placeOrder);

// Admin/Kitchen/Waiter routes
router.get('/active', authMiddleware, getActiveOrders);
router.patch('/item/:itemId/status', authMiddleware, updateOrderItemStatus);

module.exports = router;
