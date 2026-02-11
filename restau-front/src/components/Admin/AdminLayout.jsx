import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

const AdminLayout = () => {
    return (
        <div style={{ display: 'flex' }}>
            <AdminSidebar />
            <main style={{ flex: 1, marginLeft: '250px', padding: 'var(--space-xl)' }}>
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
