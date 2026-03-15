const Hotel = require('./Hotel');
const Table = require('./Table');
const MenuCategory = require('./MenuCategory');
const MenuItem = require('./MenuItem');
const Customer = require('./Customer');
const Order = require('./Order');
const OrderItem = require('./OrderItem');

// Hotel Associations
Hotel.hasMany(Table, { foreignKey: 'hotelId' });
Table.belongsTo(Hotel, { foreignKey: 'hotelId' });

Hotel.hasMany(MenuCategory, { foreignKey: 'hotelId' });
MenuCategory.belongsTo(Hotel, { foreignKey: 'hotelId' });

Hotel.hasMany(Order, { foreignKey: 'hotelId' });
Order.belongsTo(Hotel, { foreignKey: 'hotelId' });

// Category and Menu Item
MenuCategory.hasMany(MenuItem, { foreignKey: 'categoryId' });
MenuItem.belongsTo(MenuCategory, { foreignKey: 'categoryId' });

// Table and Order
Table.hasMany(Order, { foreignKey: 'tableId', onDelete: 'NO ACTION' });
Order.belongsTo(Table, { foreignKey: 'tableId' });

// Customer and Order
Customer.hasMany(Order, { foreignKey: 'customerId', onDelete: 'NO ACTION' });
Order.belongsTo(Customer, { foreignKey: 'customerId' });

// Order and Items
Order.hasMany(OrderItem, { foreignKey: 'orderId' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

MenuItem.hasMany(OrderItem, { foreignKey: 'menuItemId', onDelete: 'NO ACTION' });
OrderItem.belongsTo(MenuItem, { foreignKey: 'menuItemId' });

module.exports = {
    Hotel,
    Table,
    MenuCategory,
    MenuItem,
    Customer,
    Order,
    OrderItem
};
