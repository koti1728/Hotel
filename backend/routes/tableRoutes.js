const express = require('express');
const router = express.Router();
const { getTables, createTable, updateTableStatus } = require('../controllers/tableController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware, getTables);
router.post('/', authMiddleware, createTable);
router.patch('/:id/status', authMiddleware, updateTableStatus);

module.exports = router;
