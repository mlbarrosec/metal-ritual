import axios from 'axios';

const api = axios.create({
  baseURL: 'https://metal-ritual-production.up.railway.app/api/search/', // Substitua pela URL da sua API
});

export default api;