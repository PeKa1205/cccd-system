// src/api/authApi.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth'; // Địa chỉ Backend NodeJS sau này

export const loginApi = async (username, password) => {
  try {
    // Gửi yêu cầu POST tới Backend
    const response = await axios.post(`${API_URL}/login`, { username, password });
    return response.data; // Trả về Token và thông tin User
  } catch (error) {
    throw error.response.data;
  }
};