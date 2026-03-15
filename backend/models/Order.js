const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Order = sequelize.define('Order', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    hotelId: { type: DataTypes.INTEGER, allowNull: false },
    tableId: { type: DataTypes.INTEGER, allowNull: false },
    customerId: { type: DataTypes.INTEGER, allowNull: false },
    totalAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    taxAmount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    serviceCharge: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    grandTotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: { 
        type: DataTypes.STRING(50), 
        defaultValue: 'Pending'
    },
    paymentStatus: { 
        type: DataTypes.STRING(50), 
        defaultValue: 'Unpaid' 
    }
}, { timestamps: true });

module.exports = Order;
