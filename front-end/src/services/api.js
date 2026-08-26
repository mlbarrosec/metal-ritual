/**
 * Configuração de clientes Axios para requisições HTTP
 * 
 * Este arquivo centraliza a criação de instâncias Axios com bases URLs
 * pré-configuradas para comunicação com diferentes serviços da API Metal Ritual.
 * 
 * - api: Cliente para requisições de busca de bandas e músicas
 * - api2: Cliente para requisições do serviço de IA de busca de álbuns
 */

import axios from 'axios';

const api = axios.create({
  baseURL: 'https://metal-ritual-production.up.railway.app/api/search/',
});

const api2 = axios.create({
  baseURL: 'https://metal-ritual-ia-album-search-production.up.railway.app/api/',
});

export { api, api2 };

