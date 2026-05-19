import express from 'express';
import filmesService from '../services/filmes.service.js';

const router = express.Router();

// Rota GET - Intercepta a busca e retorna os dados em JSON
router.get('/filmes', async (req, res) => {
    try {
        const filmes = await filmesService.listarTodos();
        res.json(filmes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Rota POST - Intercepta a criação
router.post('/filmes', async (req, res) => {
    try {
        const { nome, categoria } = req.body;
        if (!nome || !categoria) {
            return res.status(400).json({ error: 'Nome e categoria são obrigatórios.' });
        }
        const novoFilme = await filmesService.criar(nome, categoria);
        res.status(201).json(novoFilme);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
