import pool from '../config/db.js';

class FilmesService {
    // Função assíncrona para Listar (Read)
    async listarTodos() {
        try {
            const resultado = await pool.query('SELECT * FROM filmes;');
            return resultado.rows;
        } catch (error) {
            throw new Error('Erro ao buscar filmes no banco: ' + error.message);
        }
    }

    // Função assíncrona para Criar (Create)
    async criar(nome, categoria) {
        try {
            // O Postgres usa gen_random_uuid() para gerar o ID automaticamente se configurado,
            // ou podes deixar o banco tratar caso a coluna tenha um DEFAULT.
            const queryText = 'INSERT INTO filmes (id, nome, categoria) VALUES (gen_random_uuid(), $1, $2) RETURNING *;';
            const valores = [nome, categoria];
            const resultado = await pool.query(queryText, valores);
            return resultado.rows[0];
        } catch (error) {
            throw new Error('Erro ao inserir filme no banco: ' + error.message);
        }
    }
}

// Exporta uma instância da classe conforme solicitado
export default new FilmesService();