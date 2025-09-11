// api/dashboard-data.js
const { Pool } = require('pg');
const express = require('express');

const app = express();
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Método não permitido.' });
  }

  // Obtendo o token do cabeçalho de autorização
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(401).json({ message: 'Token não fornecido. Acesso negado.' });
  }

  try {
    // Verificando o token no banco de dados
    const result = await pool.query('SELECT username FROM users WHERE token = $1', [token]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Token inválido ou expirado.' });
    }

    // Se o token for válido, retorna os dados privados
    res.status(200).json({ message: 'Dados privados do usuário', data: 'Seus dados privados estão aqui' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro ao acessar os dados privados.' });
  }
};
