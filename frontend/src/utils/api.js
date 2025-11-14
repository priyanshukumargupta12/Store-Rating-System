import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const authAPI = {
  register: (data) => {
    console.log('Registering with data:', data);
    return axios.post(`${API_URL}/auth/register`, data);
  },
  login: (data) => axios.post(`${API_URL}/auth/login`, data),
  updatePassword: (data) => axios.put(`${API_URL}/auth/update-password`, data, {
    headers: getAuthHeader()
  })
};

export const adminAPI = {
  getDashboard: () => {
    console.log('Fetching admin dashboard');
    return axios.get(`${API_URL}/admin/dashboard`, { headers: getAuthHeader() });
  },
  addUser: (data) => axios.post(`${API_URL}/admin/add-user`, data, { headers: getAuthHeader() }),
  getUsers: (params) => {
    console.log('Fetching users with params:', params);
    return axios.get(`${API_URL}/admin/users`, { params, headers: getAuthHeader() });
  },
  addStore: (data) => axios.post(`${API_URL}/admin/add-store`, data, { headers: getAuthHeader() }),
  getStores: (params) => {
    console.log('Fetching stores with params:', params);
    return axios.get(`${API_URL}/admin/stores`, { params, headers: getAuthHeader() });
  }
};

export const userAPI = {
  getStores: (params) => axios.get(`${API_URL}/user/stores`, { params, headers: getAuthHeader() }),
  submitRating: (data) => axios.post(`${API_URL}/user/submit-rating`, data, { headers: getAuthHeader() })
};

export const storeOwnerAPI = {
  getDashboard: () => axios.get(`${API_URL}/store-owner/dashboard`, { headers: getAuthHeader() })
};
