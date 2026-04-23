import axios from 'axios';

// Создаем базовый экземпляр (чтобы не писать localhost:3000 каждый раз)
const api = axios.create({
  baseURL: 'http://localhost:3000',
});

// Настраиваем ПЕРЕХВАТЧИК (Interceptor) для исходящих запросов
api.interceptors.request.use(
  (config) => {
    
    const token = localStorage.getItem('token');
    
    // Если токен есть, аккуратно приклеиваем его в заголовки
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config; // Отпускаем запрос дальше на сервер
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;