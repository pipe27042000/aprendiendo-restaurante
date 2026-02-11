import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';

const Reservations = () => {
    const { addToast } = useToast();
    const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: 2 });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.phone || !form.date || !form.time) {
            addToast('Por favor completa todos los campos', 'error');
            return;
        }

        fetch(`${import.meta.env.VITE_API_URL}/api/reservations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        }).then(res => {
            if (res.ok) {
                addToast('¡Reserva creada exitosamente! 📋');
                setForm({ name: '', phone: '', date: '', time: '', guests: 2 });
            } else {
                addToast('Error al crear la reserva', 'error');
            }
        }).catch(() => addToast('Error de conexión', 'error'));
    };

    const inputStyle = {
        width: '100%', padding: '10px', border: '1px solid #ddd',
        borderRadius: 'var(--radius-sm)', boxSizing: 'border-box'
    };

    return (
        <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--space-lg)' }}>Reservar Mesa</h1>
            <div className="card" style={{ padding: 'var(--space-xl)' }}>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 'var(--space-md)' }}>
                        <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600' }}>Nombre</label>
                        <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} placeholder="Tu nombre" />
                    </div>
                    <div style={{ marginBottom: 'var(--space-md)' }}>
                        <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600' }}>Teléfono</label>
                        <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={inputStyle} placeholder="Tu teléfono" />
                    </div>
                    <div className="flex gap-md" style={{ marginBottom: 'var(--space-md)' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600' }}>Fecha</label>
                            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inputStyle} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600' }}>Hora</label>
                            <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} style={inputStyle} />
                        </div>
                    </div>
                    <div style={{ marginBottom: 'var(--space-lg)' }}>
                        <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600' }}>N° Personas</label>
                        <input type="number" min="1" max="20" value={form.guests} onChange={e => setForm({ ...form, guests: parseInt(e.target.value) })} style={inputStyle} />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '1rem' }}>Reservar</button>
                </form>
            </div>
        </div>
    );
};

export default Reservations;
