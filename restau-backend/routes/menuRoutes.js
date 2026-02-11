const express = require('express');
const router = express.Router();
const { getMenu, addMenuItem, updateMenuItem, deleteMenuItem, getCategories, addCategory, deleteCategory } = require('../controllers/menuController');

router.get('/', getMenu);
router.post('/', addMenuItem);
router.put('/:id', updateMenuItem);
router.delete('/:id', deleteMenuItem);
router.get('/categories', getCategories);
router.post('/categories', addCategory);
router.delete('/categories/:name', deleteCategory);

module.exports = router;
