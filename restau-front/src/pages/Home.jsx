import React from 'react'

const Home = () => {
    return (
        <div className='text-center' style={{ paddingTop: '5rem' }}>
            <h1 className='text-primary' style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: 'var(--space-md)' }}>Bienvenido a Segundo Restaurante</h1>
            <p className='text-secondary' style={{ fontSize: '1.2rem', marginBottom: 'var(--space-lg)' }}>Tu destino para comida rápida deliciosa.</p>
            <p className='text-secondary' style={{ fontSize: '1rem' }}>Explora nuestro menú y haz tu pedido.</p>
        </div>
    )
}

export default Home
