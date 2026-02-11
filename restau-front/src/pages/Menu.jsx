import React, { useEffect, useState } from 'react';
import MenuItem from '../components/Menu/MenuItem';

const Menu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('Todos');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch(`${import.meta.env.VITE_API_URL}/api/menu`).then(res => res.json()),
            fetch(`${import.meta.env.VITE_API_URL}/api/menu/categories`).then(res => res.json())
        ]).then(([menu, cats]) => {
            setMenuItems(menu);
            setCategories(['Todos', ...cats]);
            setLoading(false);
        });
    }, []);

    const filteredItems = selectedCategory === 'Todos'
        ? menuItems
        : menuItems.filter(item => item.category === selectedCategory);

    if (loading) return <div className="container text-center" style={{ padding: '4rem 0' }}>Cargando menú...</div>;

    return (
        <div className="container">
            <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--space-lg)' }}>Nuestro Menú</h1>

            {/* Category Filter */}
            <div className="flex gap-sm" style={{ marginBottom: 'var(--space-xl)', flexWrap: 'wrap' }}>
                {categories.map(cat => (
                    <button key={cat}
                        className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setSelectedCategory(cat)}
                    >{cat}</button>
                ))}
            </div>

            {/* Menu Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-lg)' }}>
                {filteredItems.map(item => (
                    <MenuItem key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default Menu;
