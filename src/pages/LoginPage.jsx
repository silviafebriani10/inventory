import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom'; // Import Link dari react-router-dom
import LoginForm from '../components/auth/LoginForm';
import './LoginPage.css';

const LoginPage = () => {
  const { login } = useAuth();
  const [error, setError] = useState('');

  const handleLogin = async (credentials) => {
    const success = login(credentials);
    if (!success) {
      setError('Username atau password salah');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Login Inventory</h1>
        {error && <p className="error-message">{error}</p>}
        <LoginForm onSubmit={handleLogin} />
        
        {/* Tambahkan link ke halaman register */}
        <div className="register-link">
          Belum punya akun? <Link to="/register">Daftar disini</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;