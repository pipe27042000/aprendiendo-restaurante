import { Routes, Route, Outlet } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Welcome from './pages/Welcome'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Reservations from './pages/Reservations'
import Login from './pages/Login'
import AdminLayout from './components/Admin/AdminLayout'
import AdminDashboard from './pages/Admin/Dashboard'
import AdminOrders from './pages/Admin/Orders'
import AdminTables from './pages/Admin/Tables'
import AdminReservations from './pages/Admin/Reservations'
import AdminMenu from './pages/Admin/Menu'
import AdminCategories from './pages/Admin/Categories'
import RequireAuth from './components/Admin/RequireAuth'

function App() {
    return (
        <Routes>
            {/* Welcome / Role Selection */}
            <Route path="/" element={<Welcome />} />

            {/* Client Routes */}
            <Route path="/home" element={<Layout><Outlet /></Layout>}>
                <Route index element={<Home />} />
            </Route>
            <Route path="/menu" element={<Layout><Outlet /></Layout>}>
                <Route index element={<Menu />} />
            </Route>
            <Route path="/reservas" element={<Layout><Outlet /></Layout>}>
                <Route index element={<Reservations />} />
            </Route>

            {/* Admin Login */}
            <Route path="/login" element={<Login />} />

            {/* Admin Routes */}
            <Route path="/admin" element={
                <RequireAuth>
                    <AdminLayout />
                </RequireAuth>
            }>
                <Route index element={<AdminDashboard />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="tables" element={<AdminTables />} />
                <Route path="reservations" element={<AdminReservations />} />
                <Route path="menu" element={<AdminMenu />} />
                <Route path="categories" element={<AdminCategories />} />
            </Route>
        </Routes>
    )
}

export default App
