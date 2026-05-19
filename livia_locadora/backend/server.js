import express from 'express';
import dotenv from 'dotenv';
import filmesRoute from './src/routes/filmes.route.js';

// Inicializa as variáveis de ambiente do .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Liga as rotas desacopladas à rota /api
app.use('/api', filmesRoute);

app.get('/', (req, res) => {
    res.send('Servidor Conectado ao Banco PostgreSQL com Sucesso!');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});