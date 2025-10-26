import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Data dummy users (ganti dengan API call di production)
  const dummyUsers = [
    { id: 1, username: 'admin', password: 'admin123', role: 'admin', email: 'admin@example.com' },
    { id: 2, username: 'petugas', password: 'petugas123', role: 'petugas', email: 'petugas@example.com' },
    { id: 3, username: 'user', password: 'user123', role: 'user', email: 'user@example.com' }
  ];

  useEffect(() => {
    // Cek session saat reload
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (credentials) => {
    const foundUser = dummyUsers.find(
      u => u.username === credentials.username && 
           u.password === credentials.password
    );
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      navigate('/dashboard');
      return true;
    }
    return false;
  };

  const register = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData,
      role: userData.role || 'user' // Default role
    };
    dummyUsers.push(newUser); // Simpan ke dummy data
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    navigate('/dashboard');
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);