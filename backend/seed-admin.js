const bcrypt = require('bcryptjs');
const sequelize = require('./config/db');
const { Hotel } = require('./models');

async function seedAdmin() {
    try {
        console.log('Seeding default Admin user...');
        
        const email = 'admin@smartserve.com';
        const password = 'admin123';
        
        const existing = await Hotel.findOne({ where: { email } });
        if (existing) {
            console.log('Admin already exists.');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await Hotel.create({
            name: 'Mirchi Masala Admin',
            email: email,
            password: hashedPassword,
            address: 'SmartServe Headquarters',
            phone: '9876543210'
        });

        console.log('✅ Admin user created successfully!');
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);
    } catch (err) {
        console.error('❌ Seeding failed:', err);
    } finally {
        await sequelize.close();
    }
}

seedAdmin();
