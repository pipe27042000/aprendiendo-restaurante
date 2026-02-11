import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminSidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const linkStyle = ({ isActive }) => ({
        display: 'block',
        padding: '12px 20px',
        textDecoration: 'none',
        color: isActive ? '#fff' : 'rgba(255,255,255,0.7)',
        backgroundColor: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
        borderRadius: 'var(--radius-sm)',
        fontWeight: isActive ? 'bold' : 'normal',
        transition: 'all 0.2s',
        marginBottom: '4px'
    });

    return (
        <aside style={{
            width: '250px',
            backgroundColor: 'var(--dark)',
            color: 'white',
            minHeight: '100vh',
            padding: 'var(--space-lg)',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0,
            bottom: 0
        }}>
            <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-xl)', color: 'var(--primary)' }}>🍔 Admin</h2>
            <nav style={{ flex: 1 }}>
                <NavLink to="/admin" end style={linkStyle}>📊 Dashboard</NavLink>
                <NavLink to="/admin/orders" style={linkStyle}>📦 Pedidos</NavLink>
                <NavLink to="/admin/tables" style={linkStyle}>🪑 Mesas</NavLink>
                <NavLink to="/admin/reservations" style={linkStyle}>📋 Reservas</NavLink>
                <NavLink to="/admin/menu" style={linkStyle}>🍽️ Menú</NavLink>
                <NavLink to="/admin/categories" style={linkStyle}>📂 Categorías</NavLink>
            </nav>
            <button
                onClick={handleLogout}
                style={{
                    background: 'rgba(231,76,60,0.8)',
                    border: 'none',
                    color: '#fff',
                    padding: '12px',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                🚪 Cerrar Sesión
            </button>
        </aside>
    );
};

export default AdminSidebar;
