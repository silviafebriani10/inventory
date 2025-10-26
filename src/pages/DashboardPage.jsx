import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './DashboardPage.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi API call
    const fetchData = async () => {
      try {
        // Data dummy berdasarkan role
        const dummyData = {
          admin: {
            totalBarang: 42,
            totalTransaksi: 30,
            barangMasuk: 15,
            barangKeluar: 12,
            usersCount: 5
          },
          petugas: {
            totalBarang: 42,
            barangMasuk: 15,
            barangKeluar: 12,
            todayTransactions: 3
          },
          user: {
            lastTransaction: 'Printer - Keluar',
            lastLogin: new Date().toLocaleDateString()
          }
        };

        // Simulasi loading
        await new Promise(resolve => setTimeout(resolve, 500));
        setStats(dummyData[user.role] || {});
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user?.role]);

  if (loading) {
    return <div className="loading-spinner">Memuat dashboard...</div>;
  }

  return (
    <div className="dashboard-page">
      <h1 className="page-title">Dashboard</h1>
      <p className="welcome-message">
        Selamat datang, <strong>{user?.username}</strong> ({user?.role})
      </p>
      
      <div className="stats-grid">
        {/* Tampilan Admin */}
        {user?.role === 'admin' && stats && (
          <>
            <div className="stat-card admin-card">
              <h3>Total Barang</h3>
              <p className="stat-value">{stats.totalBarang}</p>
            </div>
            <div className="stat-card admin-card">
              <h3>Total Transaksi</h3>
              <p className="stat-value">{stats.totalTransaksi}</p>
            </div>
            <div className="stat-card admin-card">
              <h3>Barang Masuk</h3>
              <p className="stat-value">{stats.barangMasuk}</p>
            </div>
            <div className="stat-card admin-card">
              <h3>Barang Keluar</h3>
              <p className="stat-value">{stats.barangKeluar}</p>
            </div>
            <div className="stat-card admin-card">
              <h3>Total Pengguna</h3>
              <p className="stat-value">{stats.usersCount}</p>
            </div>
          </>
        )}

        {/* Tampilan Petugas */}
        {user?.role === 'petugas' && stats && (
          <>
            <div className="stat-card staff-card">
              <h3>Stok Barang</h3>
              <p className="stat-value">{stats.totalBarang}</p>
            </div>
            <div className="stat-card staff-card">
              <h3>Transaksi Hari Ini</h3>
              <p className="stat-value">{stats.todayTransactions}</p>
            </div>
            <div className="stat-card staff-card">
              <h3>Barang Masuk</h3>
              <p className="stat-value">{stats.barangMasuk}</p>
            </div>
            <div className="stat-card staff-card">
              <h3>Barang Keluar</h3>
              <p className="stat-value">{stats.barangKeluar}</p>
            </div>
          </>
        )}

        {/* Tampilan User Biasa */}
        {user?.role === 'user' && stats && (
          <div className="user-dashboard">
            <div className="stat-card user-card">
              <h3>Transaksi Terakhir</h3>
              <p className="stat-value">{stats.lastTransaction || '-'}</p>
            </div>
            <div className="stat-card user-card">
              <h3>Terakhir Login</h3>
              <p className="stat-value">{stats.lastLogin}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;