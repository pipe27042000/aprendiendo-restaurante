import React from 'react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const CartDrawer = () => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const { addToast } = useToast();

    const [tables, setTables] = React.useState([]);
    const [selectedTable, setSelectedTable] = React.useState('');
    const [customerName, setCustomerName] = React.useState('');
    const [customerPhone, setCustomerPhone] = React.useState('');
    const [customerNotes, setCustomerNotes] = React.useState('');

    React.useEffect(() => {
        if (isCartOpen) {
            fetch(`${import.meta.env.VITE_API_URL}/api/tables`)
                .then(res => res.json())
                .then(data => setTables(data))
                .catch(err => console.error('Error fetching tables:', err));
        }
    }, [isCartOpen]);

    const handleCheckout = () => {
        if (!customerName.trim()) {
            addToast('Por favor ingresa tu nombre 👤', 'error');
            return;
        }
        if (!selectedTable) {
            addToast('Por favor selecciona una mesa 🪑', 'error');
            return;
        }

        const order = {
            items: cart,
            total: cartTotal,
            customer: {
                name: customerName.trim(),
                phone: customerPhone.trim() || null,
                notes: customerNotes.trim() || null
            },
            tableId: selectedTable
        };

        fetch(`${import.meta.env.VITE_API_URL}/api/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        })
            .then(res => {
                if (res.ok) {
                    addToast(`¡Pedido confirmado! Total: $${cartTotal.toFixed(2)} 🚀`);
                    clearCart();
                    setIsCartOpen(false);
                    setSelectedTable('');
                    setCustomerName('');
                    setCustomerPhone('');
                    setCustomerNotes('');
                } else {
                    addToast('Error al realizar el pedido 😢', 'error');
                }
            })
            .catch(err => addToast('Error de conexión ⚠️', 'error'));
    };

    if (!isCartOpen) return null;

    const inputStyle = {
        width: '100%',
        padding: '8px 12px',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid #ddd',
        fontSize: '0.9rem',
        boxSizing: 'border-box',
        transition: 'border-color 0.2s'
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0, right: 0, bottom: 0,
            width: '100%', maxWidth: '420px',
            backgroundColor: 'var(--bg-card)',
            boxShadow: '-4px 0 10px rgba(0,0,0,0.1)',
            zIndex: 1000,
            display: 'flex', flexDirection: 'column',
            padding: 'var(--space-md)',
            transform: isCartOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 0.3s ease-in-out'
        }}>
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-lg)', borderBottom: '1px solid #ddd', paddingBottom: 'var(--space-sm)' }}>
                <h2 style={{ margin: 0 }}>🛒 Tu Pedido</h2>
                <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
                {cart.length === 0 ? (
                    <p className="text-secondary text-center">Tu carrito está vacío.</p>
                ) : (
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {cart.map(item => (
                            <li key={item.id} className="flex gap-sm" style={{ marginBottom: 'var(--space-md)', borderBottom: '1px solid #eee', paddingBottom: 'var(--space-sm)' }}>
                                {item.image && (
                                    <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                                )}
                                <div style={{ flex: 1 }}>
                                    <div className="flex justify-between">
                                        <h4 style={{ margin: 0 }}>{item.name}</h4>
                                        <span className="text-primary" style={{ fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center" style={{ marginTop: 'var(--space-xs)' }}>
                                        <div className="flex items-center gap-sm">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: '#eee', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: '#eee', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--accent)', fontSize: '0.8rem', background: 'none', border: 'none', cursor: 'pointer' }}>Eliminar</button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {cart.length > 0 && (
                <div style={{ marginTop: 'var(--space-md)', borderTop: '1px solid #ddd', paddingTop: 'var(--space-md)' }}>
                    <div style={{ marginBottom: 'var(--space-md)', padding: 'var(--space-md)', backgroundColor: '#f8f9fa', borderRadius: 'var(--radius-sm)', border: '1px solid #eee' }}>
                        <h4 style={{ margin: '0 0 var(--space-sm) 0', fontSize: '0.9rem' }}>👤 Tus Datos</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                            <input type="text" placeholder="Nombre *" value={customerName} onChange={(e) => setCustomerName(e.target.value)} style={inputStyle} />
                            <input type="tel" placeholder="Teléfono (opcional)" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} style={inputStyle} />
                            <input type="text" placeholder="Notas especiales (opcional)" value={customerNotes} onChange={(e) => setCustomerNotes(e.target.value)} style={inputStyle} />
                        </div>
                    </div>

                    <div style={{ marginBottom: 'var(--space-md)' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '0.9rem' }}>🪑 Selecciona tu Mesa:</label>
                        <select value={selectedTable} onChange={(e) => setSelectedTable(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
                            <option value="">-- Seleccionar Mesa --</option>
                            {tables.map(table => (
                                <option key={table.id} value={table.id} disabled={table.status === 'occupied' || table.status === 'reserved'}>
                                    {table.name} {table.status === 'occupied' ? '(Ocupada)' : table.status === 'reserved' ? '(Reservada)' : ''}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex justify-between items-center" style={{ marginBottom: 'var(--space-md)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        <span>Total:</span>
                        <span className="text-primary">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%', marginBottom: 'var(--space-sm)' }} onClick={handleCheckout}>Confirmar Pedido</button>
                    <button onClick={clearCart} className="btn btn-outline" style={{ width: '100%' }}>Vaciar Carrito</button>
                </div>
            )}
        </div>
    );
};

export default CartDrawer;
