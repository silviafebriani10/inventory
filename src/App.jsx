import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { BarangProvider } from './contexts/BarangContext';
import RoleBasedRoute from './components/layout/RoleBasedRoute';
import AppLayout from './components/layout/AppLayout';

// Auth Pages
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';

// Admin Pages
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import BarangListPage from './pages/Barang/BarangListPage';
import BarangCreatePage from './pages/Barang/BarangCreatePage';
import BarangEditPage from './pages/Barang/BarangEditPage';
import LaporanPage from './pages/Transaksi/LaporanPage';

// Petugas Pages
import PetugasDashboard from './pages/Dashboard/PetugasDashboard';
import TransaksiListPage from './pages/Transaksi/TransaksiListPage';
import TransaksiCreatePage from './pages/Transaksi/TransaksiCreatePage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <BarangProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Protected Routes */}
            <Route element={<AppLayout />}>
              {/* Admin Routes */}
              <Route element={<RoleBasedRoute allowedRoles={['admin']} />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/barang" element={<BarangListPage />} />
                <Route path="/admin/barang/tambah" element={<BarangCreatePage />} />
                <Route path="/admin/barang/edit/:id" element={<BarangEditPage />} />
                <Route path="/admin/laporan" element={<LaporanPage />} />
              </Route>
              
              {/* Petugas Routes */}
              <Route element={<RoleBasedRoute allowedRoles={['petugas']} />}>
                <Route path="/petugas/dashboard" element={<PetugasDashboard />} />
                <Route path="/petugas/transaksi" element={<TransaksiListPage />} />
                <Route path="/petugas/transaksi/tambah" element={<TransaksiCreatePage />} />
              </Route>
            </Route>
            
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </BarangProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;