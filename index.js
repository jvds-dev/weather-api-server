const express = require('express');
const fetch = require('node-fetch');
const app = express();
const PORT = process.env.PORT || 3000;
const cors = require('cors');

require('dotenv').config();

app.use(cors());

app.get('/clima', async (req, res) => {
  const cidade = req.query.cidade;
  if (!cidade) return res.status(400).json({ erro: 'Cidade não informada.' });

  try {
    const apiKey = process.env.WEATHERAPI_KEY;
    if (!apiKey) return res.status(500).json({ erro: 'Chave da API não configurada.' });

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cidade}&lang=pt`;
    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (!resposta.ok) {
      return res.status(resposta.status).json({ erro: 'Erro da API', detalhe: dados });
    }

    res.json(dados);
  } catch (erro) {
    console.error('Erro no servidor:', erro);
    res.status(500).json({ erro: 'Erro ao buscar clima.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
