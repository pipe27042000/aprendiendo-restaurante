import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Inter', sans-serif",
            color: '#fff',
            padding: 'var(--space-xl)'
        }}>
            <h1 style={{
                fontSize: '3rem',
                fontWeight: '700',
                marginBottom: 'var(--space-sm)',
                textAlign: 'center'
            }}>
                🍔 Segundo Restaurante
            </h1>
            <p style={{
                fontSize: '1.2rem',
                color: 'rgba(255,255,255,0.7)',
                marginBottom: 'var(--space-xl)',
                textAlign: 'center'
            }}>
                La mejor experiencia de comida rápida en la ciudad
            </p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'var(--space-xl)',
                maxWidth: '700px',
                width: '100%'
            }}>
                {/* Cliente Card */}
                <div
                    onClick={() => navigate('/home')}
                    style={{
                        background: 'rgba(255,255,255,0.08)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '16px',
                        padding: 'var(--space-xl)',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-8px)';
                        e.currentTarget.style.boxShadow = '0 20px 40px rgba(231,76,60,0.2)';
                        e.currentTarget.style.border = '1px solid rgba(231,76,60,0.4)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.border = '1px solid rgba(255,255,255,0.15)';
                    }}
                >
                    <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>🍽️</div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-sm)' }}>Cliente</h2>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem' }}>
                        Explora nuestro menú, haz pedidos y reserva tu mesa favorita.
                    </p>
                </div>

                {/* Admin Card */}
                <div
                    onClick={() => navigate('/login')}
                    style={{
                        background: 'rgba(255,255,255,0.08)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '16px',
                        padding: 'var(--space-xl)',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-8px)';
                        e.currentTarget.style.boxShadow = '0 20px 40px rgba(52,152,219,0.2)';
                        e.currentTarget.style.border = '1px solid rgba(52,152,219,0.4)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.border = '1px solid rgba(255,255,255,0.15)';
                    }}
                >
                    <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>⚙️</div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-sm)' }}>Administrador</h2>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem' }}>
                        Gestiona pedidos, mesas, reservas y el menú del restaurante.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Welcome;
