import React, { createContext, useState, useContext } from 'react';
import { getBarangList } from '../api/barangService';

const BarangContext = createContext();

export const BarangProvider = ({ children }) => {
  const [barang, setBarang] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBarang = async (params = {}) => {
    setLoading(true);
    try {
      const data = await getBarangList(params);
      setBarang(data);
    } catch (error) {
      console.error('Failed to fetch barang:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <BarangContext.Provider value={{ barang, loading, fetchBarang }}>
      {children}
    </BarangContext.Provider>
  );
};

export const useBarang = () => {
  const context = useContext(BarangContext);
  if (!context) {
    throw new Error('useBarang must be used within a BarangProvider');
  }
  return context;
};