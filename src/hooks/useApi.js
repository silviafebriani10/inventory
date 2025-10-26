import { useState } from 'react';
import { useApp } from '../context/AppContext';

export const useApi = (apiFunc) => {
  const { setLoading, setError, clearMessages } = useApp();
  const [data, setData] = useState(null);

  const request = async (...args) => {
    try {
      setLoading(true);
      clearMessages();
      const response = await apiFunc(...args);
      setData(response);
      return response;
    } catch (error) {
      setError(error.message || 'Something went wrong');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { data, request };
};