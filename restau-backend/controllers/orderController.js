const fs = require('fs');
const path = require('path');

const ordersFilePath = path.join(__dirname, '../data/orders.json');

let ordersData = JSON.parse(fs.readFileSync(ordersFilePath, 'utf8'));

const saveOrders = () => {
    fs.writeFileSync(ordersFilePath, JSON.stringify(ordersData, null, 2));
};

const getOrders = (req, res) => {
    ordersData = JSON.parse(fs.readFileSync(ordersFilePath, 'utf8'));
    res.json(ordersData);
};

const createOrder = (req, res) => {
    ordersData = JSON.parse(fs.readFileSync(ordersFilePath, 'utf8'));

    const newOrder = {
        ...req.body,
        id: Date.now(),
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    ordersData.push(newOrder);
    saveOrders();

    // If tableId is provided, update table status
    if (newOrder.tableId) {
        const tablesFilePath = path.join(__dirname, '../data/tables.json');
        try {
            const tablesData = JSON.parse(fs.readFileSync(tablesFilePath, 'utf8'));
            const tableIndex = tablesData.findIndex(t => t.id == newOrder.tableId);
            if (tableIndex !== -1) {
                tablesData[tableIndex].status = 'occupied';
                tablesData[tableIndex].activeOrderId = newOrder.id;
                fs.writeFileSync(tablesFilePath, JSON.stringify(tablesData, null, 2));
            }
        } catch (err) {
            console.error('Error updating table status:', err);
        }
    }

    res.status(201).json(newOrder);
};

const updateOrderStatus = (req, res) => {
    ordersData = JSON.parse(fs.readFileSync(ordersFilePath, 'utf8'));
    const { id } = req.params;
    const { status } = req.body;

    const index = ordersData.findIndex(order => order.id == id);
    if (index !== -1) {
        ordersData[index].status = status;
        saveOrders();

        // If delivered, free the table
        if (status === 'delivered' && ordersData[index].tableId) {
            const tablesFilePath = path.join(__dirname, '../data/tables.json');
            try {
                const tablesData = JSON.parse(fs.readFileSync(tablesFilePath, 'utf8'));
                const tableIndex = tablesData.findIndex(t => t.id == ordersData[index].tableId);
                if (tableIndex !== -1) {
                    tablesData[tableIndex].status = 'free';
                    tablesData[tableIndex].activeOrderId = null;
                    fs.writeFileSync(tablesFilePath, JSON.stringify(tablesData, null, 2));
                }
            } catch (err) {
                console.error('Error freeing table:', err);
            }
        }

        res.json(ordersData[index]);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

module.exports = { getOrders, createOrder, updateOrderStatus };
