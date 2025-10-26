import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import DashboardPage from './pages/DashboardPage';
import BarangPage from './pages/BarangPage';
import TransaksiPage from './pages/TransaksiPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import { AppProvider } from './context/AppContext';
import UserProfile from './pages/UserProfile';
import './App.css';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <div className="app-container">
            <Navbar />
            <div className="main-content">
              <Sidebar />
              <main className="content-area">
                <Routes>
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />

                  {/* Route dengan proteksi role */}
                  <Route path="/" element={
                    <PrivateRoute allowedRoles={['admin', 'petugas', 'user']}>
                      <DashboardPage />
                    </PrivateRoute>
                  } />

                  <Route path="/barang" element={
                    <PrivateRoute allowedRoles={['admin', 'petugas']}>
                      <BarangPage />
                    </PrivateRoute>
                  } />

                  <Route path="/transaksi" element={
                    <PrivateRoute allowedRoles={['admin', 'petugas']}>
                      <TransaksiPage />
                    </PrivateRoute>
                  } />

                  <Route path="/profile" element={
                    <PrivateRoute allowedRoles={['user']}>
                      <UserProfile />
                    </PrivateRoute>
                  } />

                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
            </div>
          </div>
        </AppProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;