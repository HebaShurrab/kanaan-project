import axios from 'axios';

// إعداد الرابط الأساسي الذي أرسله مطور الباك-إند
const API = axios.create({
  baseURL: 'https://kanaan-website.onrender.com/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ميزة ذكية: إرسال الـ Token تلقائياً مع كل طلب إذا كان المستخدم مسجلاً لدخوله
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('kanaan_token'); // أو أي اسم تحفظين به التوكن
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;