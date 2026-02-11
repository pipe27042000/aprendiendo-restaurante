const fs = require('fs');
const path = require('path');

const tablesFilePath = path.join(__dirname, '../data/tables.json');

const getTables = (req, res) => {
    try {
        const tablesData = JSON.parse(fs.readFileSync(tablesFilePath, 'utf8'));
        res.json(tablesData);
    } catch (err) {
        console.error('Error reading tables:', err);
        res.status(500).json({ message: 'Error reading tables' });
    }
};

const updateTableStatus = (req, res) => {
    try {
        const tablesData = JSON.parse(fs.readFileSync(tablesFilePath, 'utf8'));
        const { id } = req.params;
        const { status } = req.body;

        const tableIndex = tablesData.findIndex(t => t.id == id);
        if (tableIndex !== -1) {
            tablesData[tableIndex].status = status;
            if (status === 'free') {
                tablesData[tableIndex].activeOrderId = null;
            }
            fs.writeFileSync(tablesFilePath, JSON.stringify(tablesData, null, 2));
            res.json(tablesData[tableIndex]);
        } else {
            res.status(404).json({ message: 'Table not found' });
        }
    } catch (err) {
        console.error('Error updating table:', err);
        res.status(500).json({ message: 'Error updating table' });
    }
};

module.exports = { getTables, updateTableStatus };
