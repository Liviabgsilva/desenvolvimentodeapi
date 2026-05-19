import pg from 'pg';
import dotenv from 'dotenv';

// Carrega as variáveis do .env recuando uma pasta (já que db.js está dentro de src/config)
dotenv.config({ path: '../.env' }); 

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
});

// Tratamento obrigatório do evento de erro em clientes ociosos
pool.on('error', (err) => {
    console.error('Erro inesperado no cliente do pool ocioso:', err);
    process.exit(-1);
});

export default pool;