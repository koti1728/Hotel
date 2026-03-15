const { MenuCategory, MenuItem } = require('../models');

// Category Controllers
const getCategories = async (req, res) => {
    try {
        const categories = await MenuCategory.findAll({ 
            where: { hotelId: req.user.id },
            order: [['order', 'ASC']]
        });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching categories', error: error.message });
    }
};

const createCategory = async (req, res) => {
    try {
        const { name, order } = req.body;
        const category = await MenuCategory.create({
            name,
            order,
            hotelId: req.user.id
        });
        res.status(201).json(category);
    } catch (error) {
        res.status(500).json({ message: 'Error creating category', error: error.message });
    }
};

// Item Controllers
const getItems = async (req, res) => {
    try {
        const items = await MenuItem.findAll({
            include: [{
                model: MenuCategory,
                where: { hotelId: req.user.id }
            }]
        });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching items', error: error.message });
    }
};

const createItem = async (req, res) => {
    try {
        const { categoryId, name, description, price, halfPlatePrice, fullPlatePrice, imageUrl, cookingTime } = req.body;
        
        // Verify category belongs to this hotel
        const category = await MenuCategory.findOne({ where: { id: categoryId, hotelId: req.user.id } });
        if (!category) return res.status(403).json({ message: 'Unauthorized category' });

        const item = await MenuItem.create({
            categoryId,
            name,
            description,
            price,
            halfPlatePrice,
            fullPlatePrice,
            imageUrl,
            cookingTime
        });
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ message: 'Error creating item', error: error.message });
    }
};

const updateItem = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await MenuItem.findByPk(id, {
            include: [{ model: MenuCategory, where: { hotelId: req.user.id } }]
        });
        if (!item) return res.status(404).json({ message: 'Item not found' });

        await item.update(req.body);
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: 'Error updating item', error: error.message });
    }
};

module.exports = {
    getCategories,
    createCategory,
    getItems,
    createItem,
    updateItem
};
