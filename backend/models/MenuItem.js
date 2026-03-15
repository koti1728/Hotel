const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const MenuItem = sequelize.define('MenuItem', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    halfPlatePrice: { type: DataTypes.DECIMAL(10, 2) },
    fullPlatePrice: { type: DataTypes.DECIMAL(10, 2) },
    imageUrl: { type: DataTypes.TEXT },
    cookingTime: { type: DataTypes.INTEGER },
    isAvailable: { type: DataTypes.BOOLEAN, defaultValue: true },
    stockQuantity: { type: DataTypes.INTEGER, defaultValue: -1 }
}, { timestamps: true });

module.exports = MenuItem;
