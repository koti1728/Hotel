const { Table } = require('../models');
const QRCode = require('qrcode');

const getTables = async (req, res) => {
    try {
        const tables = await Table.findAll({ where: { hotelId: req.user.id } });
        res.json(tables);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tables', error: error.message });
    }
};

const createTable = async (req, res) => {
    try {
        const { tableNumber, seatCount } = req.body;
        
        // Check if table number already exists for this hotel
        const existingTable = await Table.findOne({ where: { hotelId: req.user.id, tableNumber } });
        if (existingTable) return res.status(400).json({ message: 'Table number already exists' });

        // Generate QR Code URL
        // Example: https://smartserve.app/order?hotel=1&table=5
        // For local development, we'll use a placeholder or relative path
        const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
        const orderUrl = `${baseUrl}/order?hotel=${req.user.id}&table=${tableNumber}`;
        const qrCodeDataUrl = await QRCode.toDataURL(orderUrl);

        const table = await Table.create({
            hotelId: req.user.id,
            tableNumber,
            seatCount,
            qrCode: qrCodeDataUrl,
            status: 'Available'
        });

        res.status(201).json(table);
    } catch (error) {
        res.status(500).json({ message: 'Error creating table', error: error.message });
    }
};

const updateTableStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const table = await Table.findOne({ where: { id, hotelId: req.user.id } });
        if (!table) return res.status(404).json({ message: 'Table not found' });

        await table.update({ status });
        
        // Notify all clients about table status change
        req.io.to(`hotel_${req.user.id}`).emit('table_status_updated', { tableId: id, status });

        res.json(table);
    } catch (error) {
        res.status(500).json({ message: 'Error updating table status', error: error.message });
    }
};

module.exports = {
    getTables,
    createTable,
    updateTableStatus
};
