
// Este arquivo é o ponto de entrada do servidor Express.
// Ele carrega as variáveis de ambiente, valida as credenciais necessárias
// para a API do Spotify, configura os middlewares (parsing de JSON e tratamento
// de erros), registra as rotas de busca em '/api/search' e inicia o servidor
// na porta definida em PORT (ou 3000 como padrão).
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import searchRoutes from './routes/search.routes.js';
import errorHandler from './middleware/errorHandler.js';

// verifica se as variáveis de ambiente necessárias estão definidas
const required = ['SPOTIFY_CLIENT_ID', 'SPOTIFY_CLIENT_SECRET'];
required.forEach(key => {
    if (!process.env[key]) throw new Error(`Variável de ambiente ${key} não definida`);
});

const app = express();

// Middleware que habilita o parsing de JSON nas requisições
app.use(express.json());

// Define a rota '/api/search' e associa com o arquivo de rotas searchRoutes
app.use('/api/search', searchRoutes)
app.use(errorHandler);

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})