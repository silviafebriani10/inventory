import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users] = useState([
    { id: '1', username: 'admin', email: 'admin@inventory.com', role: 'admin' },
    { id: '2', username: 'staff', email: 'staff@inventory.com', role: 'staff' }
  ]);

  const login = (username, password) => {
    const user = users.find(u => u.username === username);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  return { currentUser, login, logout, users };
};