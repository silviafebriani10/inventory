import axios from 'axios';

const API_URL = 'http://localhost:8000/api/auth'; // Asumsi backend di port 8000

export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${API_URL}/login`, credentials, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Login error:', {
      message: error.message,
      config: error.config,
      response: error.response?.data
    });
    throw error;
  }
};

export const registerUser = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  return response.data;
};

export const verifyToken = async (token) => {
  const response = await axios.get(`${API_URL}/verify`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};