import React from 'react';
import Navbar from './Navbar';
import CartDrawer from '../Cart/CartDrawer';

const Layout = ({ children }) => {
    return (
        <div className="layout">
            <Navbar />
            <CartDrawer />
            <main style={{ minHeight: '80vh', padding: 'var(--space-lg) 0' }}>
                {children}
            </main>
            <footer style={{
                backgroundColor: 'var(--dark)',
                color: 'var(--light)',
                padding: 'var(--space-lg) 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Segundo Restaurante. Todos los derechos reservados.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
