import React, { useEffect, useState } from 'react';

const AdminReservations = () => {
    const [reservations, setReservations] = useState([]);
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = () => {
        Promise.all([
            fetch(`${import.meta.env.VITE_API_URL}/api/reservations`).then(res => res.json()),
            fetch(`${import.meta.env.VITE_API_URL}/api/tables`).then(res => res.json())
        ]).then(([resData, tablesData]) => {
            setReservations(Array.isArray(resData) ? resData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) : []);
            setTables(tablesData);
            setLoading(false);
        });
    };

    useEffect(() => { fetchData(); }, []);

    const handleStatus = (id, status, tableId) => {
        fetch(`${import.meta.env.VITE_API_URL}/api/reservations/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status, tableId })
        }).then(() => fetchData());
    };

    const [selectedTables, setSelectedTables] = useState({});

    if (loading) return <div>Cargando reservas...</div>;

    return (
        <div>
            <h1 style={{ marginBottom: 'var(--space-lg)' }}>Reservas</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {reservations.length > 0 ? reservations.map(res => (
                    <div key={res.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 style={{ margin: '0 0 4px' }}>{res.name}</h3>
                            <p className="text-secondary" style={{ margin: 0, fontSize: '0.9rem' }}>
                                📞 {res.phone} | 📅 {res.date} {res.time} | 👥 {res.guests} personas
                            </p>
                            {res.tableId && (
                                <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: 'var(--primary)' }}>
                                    🪑 {tables.find(t => t.id == res.tableId)?.name || `Mesa ${res.tableId}`}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center gap-sm">
                            {res.status === 'pending' && (
                                <>
                                    <select value={selectedTables[res.id] || ''} onChange={e => setSelectedTables({ ...selectedTables, [res.id]: e.target.value })}
                                        style={{ padding: '6px', borderRadius: 'var(--radius-sm)', border: '1px solid #ddd' }}>
                                        <option value="">Mesa...</option>
                                        {tables.filter(t => t.status === 'free').map(t => (
                                            <option key={t.id} value={t.id}>{t.name}</option>
                                        ))}
                                    </select>
                                    <button className="btn btn-primary" style={{ fontSize: '0.8rem' }}
                                        onClick={() => {
                                            if (selectedTables[res.id]) handleStatus(res.id, 'confirmed', selectedTables[res.id]);
                                        }}>Confirmar</button>
                                    <button className="btn btn-outline" style={{ fontSize: '0.8rem' }} onClick={() => handleStatus(res.id, 'cancelled')}>Cancelar</button>
                                </>
                            )}
                            <span style={{
                                padding: '4px 12px', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 'bold',
                                backgroundColor: res.status === 'confirmed' ? '#e8f5e9' : res.status === 'cancelled' ? '#ffebee' : '#fff3e0',
                                color: res.status === 'confirmed' ? '#2e7d32' : res.status === 'cancelled' ? '#c62828' : '#ef6c00'
                            }}>
                                {res.status === 'pending' ? 'Pendiente' : res.status === 'confirmed' ? 'Confirmada' : 'Cancelada'}
                            </span>
                        </div>
                    </div>
                )) : (
                    <p className="text-center text-secondary">No hay reservas.</p>
                )}
            </div>
        </div>
    );
};

export default AdminReservations;
