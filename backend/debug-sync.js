const sequelize = require('./config/db');
const { Hotel, Table, MenuCategory, MenuItem, Customer, Order, OrderItem } = require('./models');

async function debugSync() {
    try {
        console.log('Syncing core models individually...');
        
        await Hotel.sync(); console.log('✅ Hotel synced');
        await Table.sync(); console.log('✅ Table synced');
        await MenuCategory.sync(); console.log('✅ MenuCategory synced');
        await MenuItem.sync(); console.log('✅ MenuItem synced');
        await Customer.sync(); console.log('✅ Customer synced');
        await Order.sync(); console.log('✅ Order synced');
        await OrderItem.sync(); console.log('✅ OrderItem synced');

        console.log('🚀 Core models synced successfully!');
    } catch (err) {
        console.error('❌ Sync failed:');
        console.error(err);
    } finally {
        await sequelize.close();
    }
}

debugSync();
