import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(username, password)) {
            addToast('¡Bienvenido, Admin! 🎉');
            navigate('/admin');
        } else {
            addToast('Credenciales incorrectas 😢', 'error');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
        }}>
            <div className="card" style={{ maxWidth: '400px', width: '100%', padding: 'var(--space-xl)' }}>
                <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>🔐 Admin Login</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 'var(--space-md)' }}>
                        <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600' }}>Usuario</label>
                        <input type="text" value={username} onChange={e => setUsername(e.target.value)}
                            style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: 'var(--radius-sm)', boxSizing: 'border-box' }}
                            placeholder="admin" />
                    </div>
                    <div style={{ marginBottom: 'var(--space-lg)' }}>
                        <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600' }}>Contraseña</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                            style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: 'var(--radius-sm)', boxSizing: 'border-box' }}
                            placeholder="••••••" />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '1rem' }}>
                        Iniciar Sesión
                    </button>
                </form>
                <p className="text-center text-secondary" style={{ marginTop: 'var(--space-md)', fontSize: '0.85rem' }}>
                    <a href="/" style={{ color: 'var(--primary)', textDecoration: 'none' }}>← Volver al inicio</a>
                </p>
            </div>
        </div>
    );
};

export default Login;
