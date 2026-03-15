const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/db');
const models = require('./models');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

// Socket.io connection
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('join_hotel', (hotelId) => {
        socket.join(`hotel_${hotelId}`);
        console.log(`Socket ${socket.id} joined hotel_${hotelId}`);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// Pass io to request object for use in controllers
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/tables', require('./routes/tableRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

app.get('/', (req, res) => {
    res.send('SmartServe API is running...');
});

const PORT = process.env.PORT || 5000;

sequelize.sync()
    .then(() => {
        console.log('Database synced successfully');
        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Error syncing database:', err);
    });
