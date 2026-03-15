const { Order, OrderItem, MenuItem, Table, Customer } = require('../models');

const placeOrder = async (req, res) => {
    try {
        const { hotelId, tableNumber, customerName, phone, items } = req.body;

        // 1. Find or create customer
        let [customer] = await Customer.findOrCreate({
            where: { phone },
            defaults: { name: customerName }
        });

        // 2. Find table
        const table = await Table.findOne({ where: { hotelId, tableNumber } });
        if (!table) return res.status(404).json({ message: 'Table not found' });

        // 3. Calculate totals
        let subtotal = 0;
        const processedItems = [];

        for (const item of items) {
            const menuItem = await MenuItem.findByPk(item.id);
            if (!menuItem) continue;

            const unitPrice = item.plateType === 'Half' ? menuItem.halfPlatePrice : menuItem.price;
            const totalPrice = unitPrice * item.quantity;
            subtotal += parseFloat(totalPrice);

            processedItems.push({
                menuItemId: item.id,
                quantity: item.quantity,
                unitPrice,
                plateType: item.plateType || 'Full',
                totalPrice,
                status: 'Pending'
            });
        }

        const tax = subtotal * 0.05; // 5% GST
        const serviceCharge = subtotal * 0.05; // 5% Service charge
        const grandTotal = subtotal + tax + serviceCharge;

        // 4. Create Order
        const order = await Order.create({
            hotelId,
            tableId: table.id,
            customerId: customer.id,
            totalAmount: subtotal,
            taxAmount: tax,
            serviceCharge: serviceCharge,
            grandTotal,
            status: 'Pending',
            paymentStatus: 'Unpaid'
        });

        // 5. Create Order Items
        for (const item of processedItems) {
            await OrderItem.create({ ...item, orderId: order.id });
        }

        // 6. Update Table Status
        await table.update({ status: 'Ordered' });

        // 7. Emit Real-time Notification to Kitchen
        const fullOrder = await Order.findByPk(order.id, {
            include: [
                { model: OrderItem, include: [MenuItem] },
                { model: Table },
                { model: Customer }
            ]
        });

        req.io.to(`hotel_${hotelId}`).emit('new_order', fullOrder);
        req.io.to(`hotel_${hotelId}`).emit('table_status_updated', { tableId: table.id, status: 'Ordered' });

        res.status(201).json(fullOrder);
    } catch (error) {
        res.status(500).json({ message: 'Error placing order', error: error.message });
    }
};

const getActiveOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { 
                hotelId: req.user.id,
                status: ['Pending', 'Accepted', 'Preparing', 'Ready']
            },
            include: [
                { model: OrderItem, include: [MenuItem] },
                { model: Table },
                { model: Customer }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
};

const updateOrderItemStatus = async (req, res) => {
    try {
        const { itemId } = req.params;
        const { status } = req.body;

        const orderItem = await OrderItem.findByPk(itemId, {
            include: [{ model: Order, where: { hotelId: req.user.id } }]
        });
        if (!orderItem) return res.status(404).json({ message: 'Order item not found' });

        await orderItem.update({ status });

        // Notify customer screen
        req.io.to(`hotel_${req.user.id}`).emit('item_status_updated', { 
            orderId: orderItem.orderId, 
            itemId, 
            status 
        });

        res.json(orderItem);
    } catch (error) {
        res.status(500).json({ message: 'Error updating item status', error: error.message });
    }
};

module.exports = {
    placeOrder,
    getActiveOrders,
    updateOrderItemStatus
};
