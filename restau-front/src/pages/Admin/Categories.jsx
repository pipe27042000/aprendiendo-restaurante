import React, { useEffect, useState } from 'react';
import { useToast } from '../../context/ToastContext';

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState('');
    const [loading, setLoading] = useState(true);
    const { addToast } = useToast();

    const fetchCategories = () => {
        fetch(`${import.meta.env.VITE_API_URL}/api/menu/categories`)
            .then(res => res.json())
            .then(data => { setCategories(data); setLoading(false); });
    };

    useEffect(() => { fetchCategories(); }, []);

    const handleAdd = (e) => {
        e.preventDefault();
        if (!newCategory.trim()) return;

        fetch(`${import.meta.env.VITE_API_URL}/api/menu/categories`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: newCategory.trim() })
        }).then(res => {
            if (res.ok) {
                addToast('Categoría agregada ✅');
                setNewCategory('');
                fetchCategories();
            }
        });
    };

    const handleDelete = (name) => {
        if (window.confirm(`¿Eliminar categoría "${name}"?`)) {
            fetch(`${import.meta.env.VITE_API_URL}/api/menu/categories/${encodeURIComponent(name)}`, { method: 'DELETE' }).then(() => {
                addToast('Categoría eliminada 🗑️');
                fetchCategories();
            });
        }
    };

    if (loading) return <div>Cargando categorías...</div>;

    return (
        <div>
            <h1 style={{ marginBottom: 'var(--space-lg)' }}>Categorías</h1>

            <form onSubmit={handleAdd} className="card flex gap-md items-center" style={{ marginBottom: 'var(--space-lg)', padding: 'var(--space-md)' }}>
                <input type="text" placeholder="Nueva categoría" value={newCategory} onChange={e => setNewCategory(e.target.value)}
                    style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: 'var(--radius-sm)' }} />
                <button type="submit" className="btn btn-primary">Agregar</button>
            </form>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-md)' }}>
                {categories.map(cat => (
                    <div key={cat} className="card flex justify-between items-center">
                        <span style={{ fontWeight: '600' }}>{cat}</span>
                        <button onClick={() => handleDelete(cat)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e74c3c', fontSize: '1.2rem' }}>×</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminCategories;
