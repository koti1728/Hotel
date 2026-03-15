const sql = require('mssql');
require('dotenv').config();

const config = {
    user: process.env.DB_USER || 'sa',
    password: process.env.DB_PASS || 'YourStrongPassword',
    server: '127.0.0.1',
    port: 59255,
    database: process.env.DB_NAME || 'SmartServe',
    options: {
        encrypt: false, // Match connection string: Encrypt=False
        trustServerCertificate: true,
        connectTimeout: 30000
    }
};

async function testConnection() {
    console.log('Testing connection with config:', { ...config, password: '***' });
    try {
        let pool = await sql.connect(config);
        console.log('✅ Connection successful!');
        const result = await pool.request().query('SELECT @@VERSION as version');
        console.log('SQL Version:', result.recordset[0].version);
        await pool.close();
    } catch (err) {
        console.error('❌ Connection failed:');
        console.error(err);
    }
}

testConnection();
