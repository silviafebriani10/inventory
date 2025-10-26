import React, { createContext, useState, useEffect } from 'react';
import { loginUser, registerUser, getCurrentUser } from '../api/authService';

// 1. Buat context
const AuthContext = createContext();

// 2. Buat provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ... isi fungsi-fungsi lainnya (login, register, dll)

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Export BOTH AuthContext dan AuthProvider
export default AuthContext; // Ini yang hilang