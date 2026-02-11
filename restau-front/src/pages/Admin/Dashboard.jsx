import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts';

const AdminDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [menuItems, setMenuItems] = useState([]);
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = () => {
        Promise.all([
            fetch(`${import.meta.env.VITE_API_URL}/api/orders`).then(res => res.json()),
            fetch(`${import.meta.env.VITE_API_URL}/api/menu`).then(res => res.json()),
            fetch(`${import.meta.env.VITE_API_URL}/api/reservations`).then(res => res.json()),
            fetch(`${import.meta.env.VITE_API_URL}/api/tables`).then(res => res.json())
        ]).then(([ordersData, menu, resData, tablesData]) => {
            setOrders(ordersData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
            setMenuItems(menu);
            setReservations(Array.isArray(resData) ? resData : []);
            setTables(tablesData);
            setLoading(false);
        });
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
    const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;
    const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;
    const occupiedTables = tables.filter(t => t.status === 'occupied').length;
    const confirmedReservations = reservations.filter(r => r.status === 'confirmed').length;

    const getWeeklySalesData = () => {
        const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
        const today = new Date();
        const last7Days = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const dayKey = d.toISOString().split('T')[0];
            const dayOrders = orders.filter(o => o.createdAt && o.createdAt.startsWith(dayKey));
            const dayTotal = dayOrders.reduce((sum, o) => sum + (o.total || 0), 0);
            last7Days.push({ name: dayNames[d.getDay()], ventas: parseFloat(dayTotal.toFixed(2)), pedidos: dayOrders.length });
        }
        return last7Days;
    };

    const getTopItems = () => {
        const itemCounts = {};
        orders.forEach(order => {
            (order.items || []).forEach(item => {
                if (!itemCounts[item.name]) itemCounts[item.name] = { name: item.name, cantidad: 0, ingresos: 0 };
                itemCounts[item.name].cantidad += item.quantity;
                itemCounts[item.name].ingresos += item.price * item.quantity;
            });
        });
        return Object.values(itemCounts).sort((a, b) => b.cantidad - a.cantidad).slice(0, 5);
    };

    const getStatusDistribution = () => {
        const counts = { pending: 0, preparing: 0, ready: 0, delivered: 0 };
        orders.forEach(o => { if (counts[o.status] !== undefined) counts[o.status]++; });
        return [
            { name: 'Pendiente', value: counts.pending, color: '#f1c40f' },
            { name: 'Preparando', value: counts.preparing, color: '#3498db' },
            { name: 'Listo', value: counts.ready, color: '#2ecc71' },
            { name: 'Entregado', value: counts.delivered, color: '#95a5a6' }
        ].filter(s => s.value > 0);
    };

    const getTodayStats = () => {
        const today = new Date().toISOString().split('T')[0];
        const todayOrders = orders.filter(o => o.createdAt && o.createdAt.startsWith(today));
        return { orders: todayOrders.length, revenue: todayOrders.reduce((sum, o) => sum + (o.total || 0), 0) };
    };

    const todayStats = getTodayStats();
    const weeklyData = getWeeklySalesData();
    const topItems = getTopItems();
    const statusData = getStatusDistribution();

    if (loading) return <div>Cargando dashboard...</div>;

    return (
        <div>
            <h1 style={{ marginBottom: 'var(--space-lg)' }}>Dashboard</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
                <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                    <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>💰 Ingresos Totales</h3>
                    <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 'var(--space-xs) 0', color: 'var(--primary)' }}>${totalRevenue.toFixed(2)}</p>
                </div>
                <div className="card" style={{ borderLeft: '4px solid #2ecc71' }}>
                    <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>📦 Pedidos Hoy</h3>
                    <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 'var(--space-xs) 0' }}>{todayStats.orders}</p>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>${todayStats.revenue.toFixed(2)} hoy</span>
                </div>
                <div className="card" style={{ borderLeft: '4px solid #f1c40f' }}>
                    <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>⏳ Pedidos Activos</h3>
                    <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 'var(--space-xs) 0' }}>{pendingOrders}</p>
                </div>
                <div className="card" style={{ borderLeft: '4px solid #3498db' }}>
                    <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>📊 Promedio</h3>
                    <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 'var(--space-xs) 0' }}>${avgOrderValue.toFixed(2)}</p>
                </div>
                <div className="card" style={{ borderLeft: '4px solid #e74c3c' }}>
                    <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>🪑 Mesas Ocupadas</h3>
                    <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 'var(--space-xs) 0' }}>{occupiedTables}/{tables.length}</p>
                </div>
                <div className="card" style={{ borderLeft: '4px solid #9b59b6' }}>
                    <h3 style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>📋 Reservas</h3>
                    <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 'var(--space-xs) 0' }}>{confirmedReservations}</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' }}>
                <div className="card" style={{ padding: 'var(--space-lg)' }}>
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>📈 Ventas Últimos 7 Días</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} formatter={(value, name) => [name === 'ventas' ? `$${value}` : value, name === 'ventas' ? 'Ventas' : 'Pedidos']} />
                                <Bar dataKey="ventas" fill="var(--primary)" radius={[4, 4, 0, 0]} name="Ventas" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="card" style={{ padding: 'var(--space-lg)' }}>
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>🥧 Estado de Pedidos</h3>
                    <div style={{ height: '300px' }}>
                        {statusData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                                        {statusData.map((entry, idx) => (<Cell key={idx} fill={entry.color} />))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (<p className="text-center text-secondary" style={{ paddingTop: '120px' }}>No hay pedidos</p>)}
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-lg)' }}>
                <div className="card" style={{ padding: 'var(--space-lg)' }}>
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>🏆 Platos Más Vendidos</h3>
                    {topItems.length > 0 ? (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead><tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}><th style={{ padding: '8px 0' }}>#</th><th>Plato</th><th style={{ textAlign: 'center' }}>Cant.</th><th style={{ textAlign: 'right' }}>Ingresos</th></tr></thead>
                            <tbody>{topItems.map((item, idx) => (<tr key={idx} style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '10px 0' }}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', borderRadius: '50%', backgroundColor: idx === 0 ? '#f1c40f' : idx === 1 ? '#bdc3c7' : idx === 2 ? '#e67e22' : '#eee', color: idx < 3 ? '#fff' : '#333', fontWeight: 'bold', fontSize: '0.75rem' }}>{idx + 1}</span>
                            </td><td style={{ fontWeight: idx === 0 ? 'bold' : 'normal' }}>{item.name}</td><td style={{ textAlign: 'center' }}>{item.cantidad}</td><td style={{ textAlign: 'right', color: 'var(--primary)', fontWeight: 'bold' }}>${item.ingresos.toFixed(2)}</td></tr>))}</tbody>
                        </table>
                    ) : (<p className="text-secondary">No hay datos aún.</p>)}
                </div>
                <div className="card" style={{ padding: 'var(--space-lg)' }}>
                    <h3 style={{ marginBottom: 'var(--space-md)' }}>🕐 Pedidos Recientes</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <tbody>{orders.slice(0, 5).map(order => (<tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '12px 0' }}><div style={{ fontWeight: 'bold' }}>#{order.id.toString().slice(-4)}</div><div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{new Date(order.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</div></td>
                            <td><div style={{ fontSize: '0.85rem' }}>{order.customer?.name || 'Invitado'}</div></td>
                            <td style={{ textAlign: 'right', fontWeight: 'bold', color: 'var(--primary)' }}>${order.total?.toFixed(2)}</td>
                            <td style={{ textAlign: 'right' }}><span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '10px', backgroundColor: order.status === 'delivered' ? '#e8f5e9' : order.status === 'preparing' ? '#e3f2fd' : '#fff3e0', color: order.status === 'delivered' ? '#2e7d32' : order.status === 'preparing' ? '#1565c0' : '#ef6c00' }}>{order.status === 'pending' ? 'Pendiente' : order.status === 'preparing' ? 'Preparando' : order.status === 'ready' ? 'Listo' : 'Entregado'}</span></td>
                        </tr>))}</tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
