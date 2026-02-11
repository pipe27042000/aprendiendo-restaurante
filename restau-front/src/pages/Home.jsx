import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    return (
        <div style={{ paddingBottom: 'var(--space-xl)' }}>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, var(--dark) 0%, #2c3e50 100%)',
                color: 'white',
                padding: '100px 20px',
                textAlign: 'center',
                borderRadius: '0 0 50px 50px',
                marginBottom: 'var(--space-xl)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="container">
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: '800',
                        marginBottom: 'var(--space-md)',
                        textShadow: '0 4px 6px rgba(0,0,0,0.3)'
                    }}>
                        Sabor que <span style={{ color: 'var(--primary)' }}>Enamora</span>
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        marginBottom: 'var(--space-xl)',
                        opacity: 0.9,
                        maxWidth: '600px',
                        margin: '0 auto var(--space-xl)'
                    }}>
                        La mejor comida rápida de la ciudad, preparada con ingredientes frescos y entregada en tu puerta en tiempo récord.
                    </p>
                    <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button
                            className="btn btn-primary"
                            style={{ padding: '12px 30px', fontSize: '1.1rem', borderRadius: '50px' }}
                            onClick={() => navigate('/menu')}
                        >
                            Ver Menú 🍔
                        </button>
                        <button
                            className="btn"
                            style={{
                                padding: '12px 30px',
                                fontSize: '1.1rem',
                                borderRadius: '50px',
                                background: 'rgba(255,255,255,0.1)',
                                color: 'white',
                                border: '2px solid rgba(255,255,255,0.3)',
                                backdropFilter: 'blur(5px)'
                            }}
                            onClick={() => navigate('/reservas')}
                        >
                            Reservar Mesa 📅
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container" style={{ marginBottom: 'var(--space-xl)' }}>
                <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-xl)', fontSize: '2rem', color: 'var(--dark)' }}>
                    ¿Por qué elegirnos?
                </h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'var(--space-lg)'
                }}>
                    <FeatureCard
                        icon="🚀"
                        title="Envío Rápido"
                        text="Tus antojos en la puerta de tu casa en menos de 30 minutos, garantizado."
                    />
                    <FeatureCard
                        icon="🥗"
                        title="Ingredientes Frescos"
                        text="Trabajamos con proveedores locales para asegurar la máxima calidad en cada bocado."
                    />
                    <FeatureCard
                        icon="💰"
                        title="Mejores Precios"
                        text="Sabor premium a precios accesibles. ¡Consulta nuestras ofertas diarias!"
                    />
                </div>
            </section>

            {/* Testimonials Section */}
            <section style={{ background: '#f8f9fa', padding: 'var(--space-xl) 0', marginBottom: 'var(--space-xl)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-xl)', fontSize: '2rem', color: 'var(--dark)' }}>
                        Lo que dicen nuestros clientes
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: 'var(--space-lg)'
                    }}>
                        <TestimonialCard
                            name="María González"
                            review="¡La mejor hamburguesa que he probado! El servicio es impecable y el ambiente muy acogedor."
                            rating="⭐⭐⭐⭐⭐"
                        />
                        <TestimonialCard
                            name="Carlos Pérez"
                            review="Excelente relación calidad-precio. Las papas fritas son adictivas. ¡Definitivamente volveré!"
                            rating="⭐⭐⭐⭐⭐"
                        />
                        <TestimonialCard
                            name="Ana Martínez"
                            review="Hice una reserva para mi cumpleaños y todo salió perfecto. Muy recomendados."
                            rating="⭐⭐⭐⭐⭐"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, text }) => (
    <div style={{
        background: 'white',
        padding: 'var(--space-xl)',
        borderRadius: '16px',
        textAlign: 'center',
        boxShadow: 'var(--shadow-sm)',
        transition: 'transform 0.3s ease',
        cursor: 'default'
    }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
        <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>{icon}</div>
        <h3 style={{ marginBottom: 'var(--space-sm)', color: 'var(--dark)' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>{text}</p>
    </div>
);

const TestimonialCard = ({ name, review, rating }) => (
    <div style={{
        background: 'white',
        padding: 'var(--space-lg)',
        borderRadius: '16px',
        boxShadow: 'var(--shadow-sm)',
        borderLeft: '4px solid var(--primary)'
    }}>
        <div style={{ marginBottom: 'var(--space-sm)', fontSize: '0.9rem' }}>{rating}</div>
        <p style={{ fontStyle: 'italic', marginBottom: 'var(--space-md)', color: 'var(--text-primary)' }}>"{review}"</p>
        <h4 style={{ color: 'var(--dark)', fontSize: '1rem' }}>- {name}</h4>
    </div>
);

export default Home;
