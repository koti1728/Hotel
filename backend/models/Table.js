const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Table = sequelize.define('Table', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    hotelId: { type: DataTypes.INTEGER, allowNull: false },
    tableNumber: { type: DataTypes.INTEGER, allowNull: false },
    seatCount: { type: DataTypes.INTEGER, defaultValue: 4 },
    qrCode: { type: DataTypes.TEXT },
    status: { 
        type: DataTypes.STRING(50), 
        defaultValue: 'Available'
    }
}, { timestamps: true });

module.exports = Table;
