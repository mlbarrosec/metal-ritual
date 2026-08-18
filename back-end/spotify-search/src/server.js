require('dotenv').config();

const required = ['SPOTIFY_CLIENT_ID', 'SPOTIFY_CLIENT_SECRET'];
required.forEach(key => {
    if (!process.env[key]) throw new Error(`Variável de ambiente ${key} não definida`);
});

const express = require('express');
const searchRoutes = require('./routes/search.routes');
const errorHandler = require('./middleware/errorHandler');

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