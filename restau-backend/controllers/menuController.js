const fs = require('fs');
const path = require('path');

const menuFilePath = path.join(__dirname, '../data/menu.json');
const categoriesFilePath = path.join(__dirname, '../data/categories.json');

let menuData = JSON.parse(fs.readFileSync(menuFilePath, 'utf8'));

const saveMenu = () => {
    fs.writeFileSync(menuFilePath, JSON.stringify(menuData, null, 2));
};

const getMenu = (req, res) => {
    menuData = JSON.parse(fs.readFileSync(menuFilePath, 'utf8'));
    res.json(menuData);
};

const addMenuItem = (req, res) => {
    menuData = JSON.parse(fs.readFileSync(menuFilePath, 'utf8'));
    const newItem = { id: Date.now(), ...req.body };
    menuData.push(newItem);
    saveMenu();
    res.status(201).json(newItem);
};

const updateMenuItem = (req, res) => {
    menuData = JSON.parse(fs.readFileSync(menuFilePath, 'utf8'));
    const { id } = req.params;
    const index = menuData.findIndex(item => item.id == id);
    if (index !== -1) {
        menuData[index] = { ...menuData[index], ...req.body };
        saveMenu();
        res.json(menuData[index]);
    } else {
        res.status(404).json({ message: 'Menu item not found' });
    }
};

const deleteMenuItem = (req, res) => {
    menuData = JSON.parse(fs.readFileSync(menuFilePath, 'utf8'));
    const { id } = req.params;
    menuData = menuData.filter(item => item.id != id);
    saveMenu();
    res.json({ message: 'Item deleted' });
};

const getCategories = (req, res) => {
    const categories = JSON.parse(fs.readFileSync(categoriesFilePath, 'utf8'));
    res.json(categories);
};

const addCategory = (req, res) => {
    const categories = JSON.parse(fs.readFileSync(categoriesFilePath, 'utf8'));
    const { name } = req.body;
    if (!categories.includes(name)) {
        categories.push(name);
        fs.writeFileSync(categoriesFilePath, JSON.stringify(categories, null, 2));
    }
    res.status(201).json(categories);
};

const deleteCategory = (req, res) => {
    let categories = JSON.parse(fs.readFileSync(categoriesFilePath, 'utf8'));
    const { name } = req.params;
    categories = categories.filter(c => c !== name);
    fs.writeFileSync(categoriesFilePath, JSON.stringify(categories, null, 2));
    res.json(categories);
};

module.exports = { getMenu, addMenuItem, updateMenuItem, deleteMenuItem, getCategories, addCategory, deleteCategory };
