import React, { useEffect, useState } from 'react';

const AdminTables = () => {
    const [tables, setTables] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);

    const fetchData = () => {
        Promise.all([
            fetch('http://localhost:3001/api/tables').then(res => res.json()),
            fetch('http://localhost:3001/api/reservations').then(res => res.json()),
            fetch('http://localhost:3001/api/orders').then(res => res.json())
        ]).then(([tablesData, resData, ordersData]) => {
            setTables(tablesData);
            setReservations(Array.isArray(resData) ? resData : []);
            setOrders(ordersData);
            setLoading(false);
        });
    };

    useEffect(() => { fetchData(); }, []);

    const toggleTable = (table) => {
        if (table.status === 'reserved') {
            const res = reservations.find(r => r.tableId == table.id && r.status === 'confirmed');
            if (res) { setModal({ type: 'reservation', data: res }); return; }
        }
        if (table.status === 'occupied') {
            const order = orders.find(o => o.id == table.activeOrderId);
            if (order) { setModal({ type: 'order', data: order }); return; }
        }
        if (table.status === 'free') {
            const newStatus = 'occupied';
            fetch(`http://localhost:3001/api/tables/${table.id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            }).then(() => fetchData());
        }
    };

    const freeTable = (tableId) => {
        fetch(`http://localhost:3001/api/tables/${tableId}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'free' })
        }).then(() => { fetchData(); setModal(null); });
    };

    const getColor = (status) => {
        return status === 'free' ? '#2ecc71' : status === 'occupied' ? '#e74c3c' : '#f1c40f';
    };

    if (loading) return <div>Cargando mesas...</div>;

    return (
        <div>
            <h1 style={{ marginBottom: 'var(--space-lg)' }}>Mesas</h1>
            <div className="flex gap-md" style={{ marginBottom: 'var(--space-lg)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#2ecc71', display: 'inline-block' }}></span> Libre</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#e74c3c', display: 'inline-block' }}></span> Ocupada</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#f1c40f', display: 'inline-block' }}></span> Reservada</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 'var(--space-md)' }}>
                {tables.map(table => (
                    <div key={table.id} onClick={() => toggleTable(table)} className="card" style={{
                        cursor: 'pointer', textAlign: 'center', borderTop: `4px solid ${getColor(table.status)}`,
                        transition: 'transform 0.2s', padding: 'var(--space-lg)'
                    }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                        <h3>{table.name}</h3>
                        <p className="text-secondary" style={{ fontSize: '0.85rem' }}>Capacidad: {table.capacity}</p>
                        <span style={{ fontSize: '0.8rem', padding: '2px 10px', borderRadius: '10px', backgroundColor: getColor(table.status), color: '#fff' }}>
                            {table.status === 'free' ? 'Libre' : table.status === 'occupied' ? 'Ocupada' : 'Reservada'}
                        </span>
                        {table.status === 'reserved' && <p style={{ fontSize: '0.7rem', color: '#999', marginTop: '6px' }}>Click para ver reserva</p>}
                        {table.status === 'occupied' && <p style={{ fontSize: '0.7rem', color: '#999', marginTop: '6px' }}>Click para ver pedido</p>}
                    </div>
                ))}
            </div>

            {/* Modal */}
            {modal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }} onClick={() => setModal(null)}>
                    <div className="card" style={{ maxWidth: '500px', width: '90%', padding: 'var(--space-xl)' }} onClick={e => e.stopPropagation()}>
                        {modal.type === 'reservation' && (<>
                            <h2 style={{ marginBottom: 'var(--space-md)' }}>📋 Reserva</h2>
                            <p><strong>Nombre:</strong> {modal.data.name}</p>
                            <p><strong>Teléfono:</strong> {modal.data.phone}</p>
                            <p><strong>Fecha:</strong> {modal.data.date}</p>
                            <p><strong>Hora:</strong> {modal.data.time}</p>
                            <p><strong>Personas:</strong> {modal.data.guests}</p>
                        </>)}
                        {modal.type === 'order' && (<>
                            <h2 style={{ marginBottom: 'var(--space-md)' }}>📦 Pedido #{modal.data.id?.toString().slice(-4)}</h2>
                            <p><strong>Cliente:</strong> {modal.data.customer?.name || 'Invitado'}</p>
                            {modal.data.customer?.phone && <p><strong>Teléfono:</strong> {modal.data.customer.phone}</p>}
                            <p><strong>Total:</strong> <span className="text-primary" style={{ fontWeight: 'bold' }}>${modal.data.total?.toFixed(2)}</span></p>
                            <p><strong>Estado:</strong> {modal.data.status}</p>
                            <div style={{ marginTop: 'var(--space-sm)' }}>
                                {modal.data.items?.map(item => (<div key={item.id} style={{ padding: '4px 0' }}>{item.quantity}x {item.name} - ${(item.price * item.quantity).toFixed(2)}</div>))}
                            </div>
                        </>)}
                        <div className="flex gap-sm" style={{ marginTop: 'var(--space-lg)' }}>
                            <button className="btn btn-outline" onClick={() => setModal(null)}>Cerrar</button>
                            <button className="btn btn-primary" onClick={() => freeTable(modal.type === 'reservation' ? modal.data.tableId : tables.find(t => t.activeOrderId == modal.data.id)?.id)}>Liberar Mesa</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminTables;
