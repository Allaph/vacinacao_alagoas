const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Base de dados em memória (Fictícia / Alagoas)
const cities = [
  { id: 1, name: 'Maceió', state: 'AL', region: 'Metropolitana', population: 1021718 },
  { id: 2, name: 'Arapiraca', state: 'AL', region: 'Agreste', population: 234696 },
  { id: 3, name: 'Marechal Deodoro', state: 'AL', region: 'Metropolitana', population: 60370 },
  { id: 4, name: 'Penedo', state: 'AL', region: 'Baixo São Francisco', population: 63846 }
];

const vaccinationPoints = [
  { id: 1, cityId: 1, name: 'UBS Pitanguinha', address: 'Rua Antônio Nogueira, s/n - Pitanguinha', hours: '08:00 - 17:00', vaccines: ['Gripe', 'COVID-19', 'Tríplice Viral'] },
  { id: 2, cityId: 1, name: 'CAT Praia - Ponta Verde', address: 'Av. Silvio Carlos Viana - Ponta Verde', hours: '09:00 - 16:00', vaccines: ['COVID-19', 'Febre Amarela'] },
  { id: 3, cityId: 2, name: 'UBS Dr. Judá Mota', address: 'Rua São José, Alto do Cruzeiro', hours: '07:30 - 16:30', vaccines: ['Gripe', 'Hepatite B', 'Tétano'] },
  { id: 4, cityId: 3, name: 'Posto de Saúde Central', address: 'Centro Histórico', hours: '08:00 - 16:00', vaccines: ['Gripe', 'COVID-19'] }
];

// -----------------------------------------------------------------------------
// ENDPOINTS
// -----------------------------------------------------------------------------

// GET /cities -> Retorna a lista de cidades disponíveis
app.get('/cities', (req, res) => {
  return res.status(200).json({
    success: true,
    total: cities.length,
    data: cities
  });
});

// GET /cities/:id -> Retorna detalhes de uma cidade específica
app.get('/cities/:id', (req, res) => {
  const cityId = parseInt(req.params.id, 10);
  const city = cities.find(c => c.id === cityId);

  if (!city) {
    return res.status(404).json({
      success: false,
      message: 'Cidade não encontrada.'
    });
  }

  return res.status(200).json({
    success: true,
    data: city
  });
});

// GET /vaccination-points/:cityId -> Retorna pontos de vacinação de uma cidade
app.get('/vaccination-points/:cityId', (req, res) => {
  const cityId = parseInt(req.params.cityId, 10);
  const cityExists = cities.some(c => c.id === cityId);

  if (!cityExists) {
    return res.status(404).json({
      success: false,
      message: 'Cidade informada não existe no cadastro.'
    });
  }

  const points = vaccinationPoints.filter(p => p.cityId === cityId);

  return res.status(200).json({
    success: true,
    cityId: cityId,
    total: points.length,
    data: points
  });
});

// POST /vaccination-points -> Cadastra um novo ponto de vacinação
app.post('/vaccination-points', (req, res) => {
  const { cityId, name, address, hours, vaccines } = req.body;

  if (!cityId || !name || !address) {
    return res.status(400).json({
      success: false,
      message: 'Os campos cityId, name e address são obrigatórios.'
    });
  }

  const cityExists = cities.some(c => c.id === parseInt(cityId, 10));
  if (!cityExists) {
    return res.status(404).json({
      success: false,
      message: 'Cidade vinculada (cityId) não encontrada.'
    });
  }

  const newPoint = {
    id: vaccinationPoints.length + 1,
    cityId: parseInt(cityId, 10),
    name,
    address,
    hours: hours || '08:00 - 17:00',
    vaccines: Array.isArray(vaccines) ? vaccines : [vaccines || 'Geral']
  };

  vaccinationPoints.push(newPoint);

  return res.status(201).json({
    success: true,
    message: 'Ponto de vacinação cadastrado com sucesso.',
    data: newPoint
  });
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});