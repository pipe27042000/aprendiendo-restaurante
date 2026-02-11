import React, { useEffect, useState } from 'react';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('todos');
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 10;

    const fetchData = () => {
        Promise.all([
            fetch(`${import.meta.env.VITE_API_URL}/api/orders`).then(res => res.json()),
            fetch(`${import.meta.env.VITE_API_URL}/api/tables`).then(res => res.json())
        ]).then(([ordersData, tablesData]) => {
            setOrders(ordersData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
            setTables(tablesData);
            setLoading(false);
        }).catch(err => setLoading(false));
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    const handleStatusChange = (id, status) => {
        fetch(`${import.meta.env.VITE_API_URL}/api/orders/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        }).then(() => fetchData());
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return '#f39c12';
            case 'preparing': return '#3498db';
            case 'ready': return '#2ecc71';
            case 'delivered': return '#95a5a6';
            default: return '#ccc';
        }
    };

    const filteredOrders = filter === 'todos' ? orders : orders.filter(o => o.status === filter);
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    const paginatedOrders = filteredOrders.slice((currentPage - 1) * ordersPerPage, currentPage * ordersPerPage);

    if (loading) return <div>Cargando pedidos...</div>;

    return (
        <div>
            <h1 style={{ marginBottom: 'var(--space-lg)' }}>Pedidos</h1>

            <div className="flex gap-sm" style={{ marginBottom: 'var(--space-lg)', flexWrap: 'wrap' }}>
                {['todos', 'pending', 'preparing', 'ready', 'delivered'].map(f => (
                    <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-outline'}`} onClick={() => { setFilter(f); setCurrentPage(1); }}>
                        {f === 'todos' ? 'Todos' : f === 'pending' ? 'Pendiente' : f === 'preparing' ? 'Preparando' : f === 'ready' ? 'Listo' : 'Entregado'}
                    </button>
                ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {paginatedOrders.length > 0 ? (
                    paginatedOrders.map(order => (
                        <div key={order.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-md)' }}>
                            <div style={{ flex: 1 }}>
                                <div className="flex items-center gap-sm" style={{ marginBottom: 'var(--space-xs)' }}>
                                    <h3 style={{ margin: 0 }}>Pedido #{order.id.toString().slice(-4)}</h3>
                                    <select value={order.status} onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                        style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem', backgroundColor: getStatusColor(order.status), color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                                        <option value="pending" style={{ color: 'black' }}>Pendiente</option>
                                        <option value="preparing" style={{ color: 'black' }}>Preparando</option>
                                        <option value="ready" style={{ color: 'black' }}>Listo</option>
                                        <option value="delivered" style={{ color: 'black' }}>Entregado</option>
                                    </select>
                                </div>
                                <p className="text-secondary" style={{ margin: 0, fontSize: '0.9rem' }}>
                                    {new Date(order.createdAt).toLocaleString()} - {order.customer?.name || 'Invitado'}
                                    {order.customer?.phone && (<span style={{ marginLeft: '6px', fontSize: '0.8rem' }}>📞 {order.customer.phone}</span>)}
                                    {order.tableId && tables.find(t => t.id == order.tableId) && (
                                        <span style={{ fontWeight: 'bold', color: 'var(--primary)', marginLeft: '8px' }}>• {tables.find(t => t.id == order.tableId).name}</span>
                                    )}
                                </p>
                                {order.customer?.notes && (
                                    <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#e67e22', fontStyle: 'italic' }}>📝 {order.customer.notes}</p>
                                )}
                                <div style={{ marginTop: 'var(--space-sm)' }}>
                                    {order.items.map(item => (
                                        <span key={item.id} style={{ display: 'inline-block', background: 'var(--bg-body)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8rem', marginRight: '4px' }}>
                                            {item.quantity}x {item.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <h3 className="text-primary">${order.total.toFixed(2)}</h3>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-secondary">No se encontraron pedidos con este filtro.</p>
                )}
            </div>

            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-md)', marginTop: 'var(--space-xl)' }}>
                    <button className="btn btn-outline" onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}
                        style={{ opacity: currentPage === 1 ? 0.5 : 1 }}>Anterior</button>
                    <span style={{ alignSelf: 'center' }}>Página {currentPage} de {totalPages}</span>
                    <button className="btn btn-outline" onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}
                        style={{ opacity: currentPage === totalPages ? 0.5 : 1 }}>Siguiente</button>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
