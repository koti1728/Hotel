const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Customer = sequelize.define('Customer', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    phone: { type: DataTypes.STRING(20), allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: true });

module.exports = Customer;
