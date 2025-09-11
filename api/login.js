require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');
const crypto = require('crypto');  // Módulo 'crypto' para gerar tokens

const app = express();
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Método não permitido.' });
  }

  const { username, password } = req.body;

  try {
    const result = await pool.query('SELECT password_hash FROM users WHERE username = $1', [username]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (passwordMatch) {
      // Gerando um token aleatório com o módulo 'crypto'
      const token = crypto.randomBytes(64).toString('hex'); // Token de 64 bytes

      // Armazenando o token no banco de dados
      await pool.query('UPDATE users SET token = $1 WHERE username = $2', [token, username]);

      // Retornando o token gerado para o frontend
      return res.status(200).json({
        message: 'Login bem-sucedido!',
        username,
        token // Enviando o token para o frontend
      });
    } else {
      return res.status(401).json({ message: 'Senha incorreta.' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro no login. Tente novamente.' });
  }
};
