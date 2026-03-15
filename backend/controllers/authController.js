const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { Hotel } = require('../models');

const register = async (req, res) => {
    try {
        const { name, email, password, address, phone } = req.body;

        const existingHotel = await Hotel.findOne({ where: { email } });
        if (existingHotel) {
            return res.status(400).json({ message: 'Hotel already exists with this email' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const hotel = await Hotel.create({
            name,
            email,
            password: hashedPassword,
            address,
            phone
        });

        const token = jwt.sign({ id: hotel.id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(201).json({
            token,
            hotel: {
                id: hotel.id,
                name: hotel.name,
                email: hotel.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error registering hotel', error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const hotel = await Hotel.findOne({ where: { email } });
        if (!hotel) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, hotel.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: hotel.id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({
            token,
            hotel: {
                id: hotel.id,
                name: hotel.name,
                email: hotel.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
};

module.exports = {
    register,
    login
};
