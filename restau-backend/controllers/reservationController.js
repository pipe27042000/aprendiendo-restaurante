const fs = require('fs');
const path = require('path');

const reservationsFilePath = path.join(__dirname, '../data/reservations.json');

let reservationsData = JSON.parse(fs.readFileSync(reservationsFilePath, 'utf8'));

const saveReservations = () => {
    fs.writeFileSync(reservationsFilePath, JSON.stringify(reservationsData, null, 2));
};

const getReservations = (req, res) => {
    reservationsData = JSON.parse(fs.readFileSync(reservationsFilePath, 'utf8'));
    res.json(reservationsData);
};

const createReservation = (req, res) => {
    reservationsData = JSON.parse(fs.readFileSync(reservationsFilePath, 'utf8'));
    const newReservation = {
        id: Date.now(),
        ...req.body,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    reservationsData.push(newReservation);
    saveReservations();
    res.status(201).json(newReservation);
};

// Update reservation status
const updateReservationStatus = (req, res) => {
    reservationsData = JSON.parse(fs.readFileSync(reservationsFilePath, 'utf8'));
    const { id } = req.params;
    const { status, tableId } = req.body;

    const index = reservationsData.findIndex(r => r.id == id);
    if (index !== -1) {
        reservationsData[index].status = status;
        if (tableId) {
            reservationsData[index].tableId = tableId;
        }
        saveReservations();

        // If confirmed with a table, update table status to reserved
        if (status === 'confirmed' && tableId) {
            const tablesFilePath = path.join(__dirname, '../data/tables.json');
            try {
                const tablesData = JSON.parse(fs.readFileSync(tablesFilePath, 'utf8'));
                const tableIndex = tablesData.findIndex(t => t.id == tableId);
                if (tableIndex !== -1) {
                    tablesData[tableIndex].status = 'reserved';
                    fs.writeFileSync(tablesFilePath, JSON.stringify(tablesData, null, 2));
                }
            } catch (err) {
                console.error('Error updating table status:', err);
            }
        }

        // If cancelled and had a table, free the table
        if (status === 'cancelled' && reservationsData[index].tableId) {
            const tablesFilePath = path.join(__dirname, '../data/tables.json');
            try {
                const tablesData = JSON.parse(fs.readFileSync(tablesFilePath, 'utf8'));
                const tableIndex = tablesData.findIndex(t => t.id == reservationsData[index].tableId);
                if (tableIndex !== -1) {
                    tablesData[tableIndex].status = 'free';
                    tablesData[tableIndex].activeOrderId = null;
                    fs.writeFileSync(tablesFilePath, JSON.stringify(tablesData, null, 2));
                }
            } catch (err) {
                console.error('Error freeing table:', err);
            }
        }

        res.json(reservationsData[index]);
    } else {
        res.status(404).json({ message: 'Reservation not found' });
    }
};

module.exports = { getReservations, createReservation, updateReservationStatus };
