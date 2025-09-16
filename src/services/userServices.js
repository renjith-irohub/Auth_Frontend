import axios from 'axios';
import { API_URL } from '../utils/url';



export const registerUserAPI = async (userData) => {
    const { data } = await axios.post(`${API_URL}/register`, userData);
    return data;
};

export const loginUserAPI = async (userData) => {
    const { data } = await axios.post(`${API_URL}/login`, userData);
    return data;
};


export const getAllUsersAPI = async (token) => {
  const { data } = await axios.get(`${API_URL}/userlist`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
};
