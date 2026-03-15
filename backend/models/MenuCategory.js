const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const MenuCategory = sequelize.define('MenuCategory', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    hotelId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING(100), allowNull: false },
    order: { type: DataTypes.INTEGER, defaultValue: 0 }
}, { timestamps: true });

module.exports = MenuCategory;
