import React from 'react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const MenuItem = ({ item }) => {
    const { addToCart } = useCart();
    const { addToast } = useToast();

    const handleAdd = () => {
        addToCart(item);
        addToast(`${item.name} agregado al carrito 🛒`);
    };

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
            <img src={item.image} alt={item.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: 'var(--space-md)' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-xs)' }}>
                    <h3 style={{ margin: 0 }}>{item.name}</h3>
                    <span className="text-primary" style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>${item.price.toFixed(2)}</span>
                </div>
                <p className="text-secondary" style={{ fontSize: '0.85rem', marginBottom: 'var(--space-md)' }}>{item.description}</p>
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleAdd}>Agregar al Carrito</button>
            </div>
        </div>
    );
};

export default MenuItem;
