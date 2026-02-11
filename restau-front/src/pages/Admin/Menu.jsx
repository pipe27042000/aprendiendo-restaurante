import React, { useEffect, useState } from 'react';
import { useToast } from '../../context/ToastContext';

const AdminMenu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [form, setForm] = useState({ name: '', description: '', price: '', category: '', image: '' });
    const { addToast } = useToast();

    const fetchData = () => {
        Promise.all([
            fetch(`${import.meta.env.VITE_API_URL}/api/menu`).then(res => res.json()),
            fetch(`${import.meta.env.VITE_API_URL}/api/menu/categories`).then(res => res.json())
        ]).then(([menu, cats]) => {
            setMenuItems(menu);
            setCategories(cats);
            setLoading(false);
        });
    };

    useEffect(() => { fetchData(); }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editItem ? `${import.meta.env.VITE_API_URL}/api/menu/${editItem.id}` : `${import.meta.env.VITE_API_URL}/api/menu`;
        const method = editItem ? 'PUT' : 'POST';

        fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...form, price: parseFloat(form.price) })
        }).then(res => {
            if (res.ok) {
                addToast(editItem ? 'Plato actualizado ✅' : 'Plato agregado ✅');
                setShowForm(false);
                setEditItem(null);
                setForm({ name: '', description: '', price: '', category: '', image: '' });
                fetchData();
            }
        });
    };

    const handleEdit = (item) => {
        setEditItem(item);
        setForm({ name: item.name, description: item.description, price: item.price.toString(), category: item.category, image: item.image || '' });
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Eliminar este plato?')) {
            fetch(`${import.meta.env.VITE_API_URL}/api/menu/${id}`, { method: 'DELETE' }).then(() => {
                addToast('Plato eliminado 🗑️');
                fetchData();
            });
        }
    };

    const inputStyle = { width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: 'var(--radius-sm)', boxSizing: 'border-box' };

    if (loading) return <div>Cargando menú...</div>;

    return (
        <div>
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-lg)' }}>
                <h1>Gestión de Menú</h1>
                <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditItem(null); setForm({ name: '', description: '', price: '', category: '', image: '' }); }}>
                    {showForm ? 'Cancelar' : '+ Agregar Plato'}
                </button>
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: 'var(--space-lg)', padding: 'var(--space-lg)' }}>
                    <h3>{editItem ? 'Editar Plato' : 'Nuevo Plato'}</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-md)', marginTop: 'var(--space-md)' }}>
                        <input placeholder="Nombre" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} required />
                        <input placeholder="Descripción" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={inputStyle} required />
                        <div className="flex gap-md">
                            <input type="number" step="0.01" placeholder="Precio" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} style={inputStyle} required />
                            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={inputStyle} required>
                                <option value="">Categoría</option>
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <input placeholder="URL de imagen" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} style={inputStyle} />
                        <button type="submit" className="btn btn-primary">{editItem ? 'Actualizar' : 'Agregar'}</button>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-md)' }}>
                {menuItems.map(item => (
                    <div key={item.id} className="card" style={{ overflow: 'hidden', padding: 0 }}>
                        {item.image && <img src={item.image} alt={item.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />}
                        <div style={{ padding: 'var(--space-md)' }}>
                            <div className="flex justify-between items-center">
                                <h3 style={{ margin: 0 }}>{item.name}</h3>
                                <span className="text-primary" style={{ fontWeight: 'bold' }}>${item.price.toFixed(2)}</span>
                            </div>
                            <p className="text-secondary" style={{ fontSize: '0.85rem', margin: '4px 0' }}>{item.description}</p>
                            <span style={{ fontSize: '0.75rem', background: '#eee', padding: '2px 8px', borderRadius: '10px' }}>{item.category}</span>
                            <div className="flex gap-sm" style={{ marginTop: 'var(--space-md)' }}>
                                <button className="btn btn-outline" style={{ fontSize: '0.8rem', flex: 1 }} onClick={() => handleEdit(item)}>Editar</button>
                                <button className="btn" style={{ fontSize: '0.8rem', flex: 1, background: '#e74c3c', color: '#fff' }} onClick={() => handleDelete(item.id)}>Eliminar</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminMenu;
