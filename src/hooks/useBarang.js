import { useContext } from 'react';
import BarangContext from '../contexts/BarangContext';

const useBarang = () => {
  const context = useContext(BarangContext);
  if (!context) {
    throw new Error('useBarang must be used within a BarangProvider');
  }
  return context;
};

export default useBarang;