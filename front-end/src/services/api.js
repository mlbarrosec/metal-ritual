import axios from 'axios';

const api = axios.create({
  baseURL: 'https://metal-ritual-production.up.railway.app/api/search/',
});

export default api;