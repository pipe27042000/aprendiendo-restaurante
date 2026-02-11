import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const { cartCount, setIsCartOpen } = useCart();

    const linkStyle = ({ isActive }) => ({
        textDecoration: 'none',
        color: isActive ? 'var(--primary)' : 'var(--dark)',
        fontWeight: isActive ? 'bold' : 'normal',
        transition: 'color 0.2s'
    });

    return (
        <nav className="navbar" style={{
            backgroundColor: 'var(--bg-card)',
            padding: 'var(--space-md) 0',
            boxShadow: 'var(--shadow-sm)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div className="container flex justify-between items-center">
                <Link to="/" style={{ textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    🍔 Segundo Restaurante
                </Link>
                <div className="flex items-center gap-md">
                    <ul className="flex gap-md" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                        <li><NavLink to="/home" style={linkStyle}>Inicio</NavLink></li>
                        <li><NavLink to="/menu" style={linkStyle}>Menú</NavLink></li>
                        <li><NavLink to="/reservas" style={linkStyle}>Reservas</NavLink></li>
                    </ul>
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="btn btn-primary"
                        style={{ position: 'relative', padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}
                    >
                        🛒 <span style={{ marginLeft: '4px' }}>{cartCount}</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
