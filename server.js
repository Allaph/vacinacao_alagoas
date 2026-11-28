const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Lista das 10 cidades de Alagoas
const cities = [
  { id: 1, name: 'Maceió', state: 'AL', region: 'Metropolitana' },
  { id: 2, name: 'Arapiraca', state: 'AL', region: 'Agreste' },
  { id: 3, name: 'Marechal Deodoro', state: 'AL', region: 'Metropolitana' },
  { id: 4, name: 'Penedo', state: 'AL', region: 'Baixo São Francisco' },
  { id: 5, name: 'Palmeira dos Índios', state: 'AL', region: 'Agreste' },
  { id: 6, name: 'União dos Palmares', state: 'AL', region: 'Zona da Mata' },
  { id: 7, name: 'Delmiro Gouveia', state: 'AL', region: 'Sertão' },
  { id: 8, name: 'Coruripe', state: 'AL', region: 'Litoral Sul' },
  { id: 9, name: 'São Miguel dos Campos', state: 'AL', region: 'Leste Alagoano' },
  { id: 10, name: 'Santana do Ipanema', state: 'AL', region: 'Sertão' }
];

// Pontos de vacinação pré-cadastrados (2 a 3 por cidade)
const vaccinationPoints = [
  // Maceió (ID 1)
  { id: 1, cityId: 1, name: 'UBS Pitanguinha', address: 'Rua Antônio Nogueira, s/n - Pitanguinha', hours: '08:00 - 17:00', vaccines: ['BCG', 'Hepatite B', 'COVID-19', 'Tríplice viral', 'Pentavalente'] },
  { id: 2, cityId: 1, name: 'CAT Praia - Ponta Verde', address: 'Av. Silvio Carlos Viana - Ponta Verde', hours: '09:00 - 16:00', vaccines: ['Febre amarela', 'Tríplice viral', 'Dengue'] },
  { id: 3, cityId: 1, name: 'UBS Pam Salobrandão', address: 'Rua Demócrito Gracindo, Bom Parto', hours: '07:00 - 16:00', vaccines: ['Pneumocócica', 'Rotavírus humano', 'DTP', 'Varicela'] },

  // Arapiraca (ID 2)
  { id: 4, cityId: 2, name: 'UBS Dr. Judá Mota', address: 'Rua São José, Alto do Cruzeiro', hours: '07:30 - 16:30', vaccines: ['BCG', 'Hepatite B', 'Poliomielite', 'HPV'] },
  { id: 5, cityId: 2, name: '5º Centro de Saúde', address: 'Praça Historiador José Abreu, Centro', hours: '08:00 - 17:00', vaccines: ['Febre amarela', 'Dengue', 'Herpes-zóster', 'Meningocócica C e ACWY'] },
  { id: 6, cityId: 2, name: 'UBS Baixa Grande', address: 'Rua Engenheiro Gordilho, Baixa Grande', hours: '08:00 - 16:00', vaccines: ['Tríplice viral', 'Tetra viral', 'Hepatite A'] },

  // Marechal Deodoro (ID 3)
  { id: 7, cityId: 3, name: 'Posto de Saúde Central', address: 'Rua Barão de Atalaia, Centro Histórico', hours: '08:00 - 16:00', vaccines: ['BCG', 'Hepatite B', 'Pentavalente', 'DTP'] },
  { id: 8, cityId: 3, name: 'UBS Taperaguá', address: 'Av. Elizabeth Gonçalves, Taperaguá', hours: '07:00 - 15:00', vaccines: ['Pneumocócica', 'Rotavírus humano', 'Varicela'] },

  // Penedo (ID 4)
  { id: 9, cityId: 4, name: 'Posto Dom Constantino', address: 'Bairro Dom Constantino', hours: '08:00 - 17:00', vaccines: ['BCG', 'Poliomielite', 'Tríplice viral', 'Dengue'] },
  { id: 10, cityId: 4, name: 'UBS Santa Luzia', address: 'Rua da Aurora, Santa Luzia', hours: '07:30 - 16:30', vaccines: ['Hepatite B', 'Febre amarela', 'HPV', 'DTP'] },

  // Palmeira dos Índios (ID 5)
  { id: 11, cityId: 5, name: 'UBS Clériston Andrade', address: 'Rua Major Cicero de Góes, Centro', hours: '08:00 - 17:00', vaccines: ['Pentavalente', 'Pneumocócica', 'Meningocócica B'] },
  { id: 12, cityId: 5, name: 'Posto de Saúde São Cristóvão', address: 'Bairro São Cristóvão', hours: '07:00 - 16:00', vaccines: ['BCG', 'Hepatite B', 'Rotavírus humano', 'Varicela'] },

  // União dos Palmares (ID 6)
  { id: 13, cityId: 6, name: 'UBS Rocha Cavalcante', address: 'Rua Hermano Plech, Centro', hours: '08:00 - 16:00', vaccines: ['Febre amarela', 'Tríplice viral', 'DTP', 'Dengue'] },
  { id: 14, cityId: 6, name: 'Posto Newton de Barros', address: 'Bairro Newton Pereira', hours: '07:30 - 15:30', vaccines: ['BCG', 'Poliomielite', 'Meningocócica C e ACWY'] },

  // Delmiro Gouveia (ID 7)
  { id: 15, cityId: 7, name: 'UBS Centro de Saúde da Mulher', address: 'Av. Castelo Branco, Centro', hours: '08:00 - 17:00', vaccines: ['HPV', 'Hepatite B', 'Tríplice viral', 'Herpes-zóster'] },
  { id: 16, cityId: 7, name: 'Posto de Saúde Bairro Novo', address: 'Rua Floriano Peixoto, Bairro Novo', hours: '07:00 - 16:00', vaccines: ['BCG', 'Pentavalente', 'Pneumocócica'] },

  // Coruripe (ID 8)
  { id: 17, cityId: 8, name: 'UBS Dra. Nadja Ribeiro', address: 'Praça Castro Alves, Centro', hours: '08:00 - 16:30', vaccines: ['Dengue', 'Febre amarela', 'Hepatite A', 'Vírus Sincicial Respiratório'] },
  { id: 18, cityId: 8, name: 'Posto de Saúde Barreiras', address: 'Povoado Barreiras', hours: '07:30 - 15:30', vaccines: ['BCG', 'Poliomielite', 'Tríplice viral'] },

  // São Miguel dos Campos (ID 9)
  { id: 19, cityId: 9, name: 'UBS Hélio Jatobá', address: 'Bairro Hélio Jatobá 2', hours: '08:00 - 17:00', vaccines: ['BCG', 'Hepatite B', 'DTP', 'Tetra viral'] },
  { id: 20, cityId: 9, name: 'Posto de Saúde Fátima', address: 'Rua Visconde de Sinimbu, Centro', hours: '07:00 - 16:00', vaccines: ['Pentavalente', 'Pneumocócica', 'Meningocócica B'] },

  // Santana do Ipanema (ID 10)
  { id: 21, cityId: 10, name: 'UBS Dr. Silvio Marinho', address: 'Rua Pedro Brandão, Centro', hours: '08:00 - 17:00', vaccines: ['BCG', 'Febre amarela', 'Tríplice viral', 'Dengue'] },
  { id: 22, cityId: 10, name: 'Posto Camoxinga', address: 'Bairro Camoxinga', hours: '07:30 - 16:00', vaccines: ['Poliomielite', 'Rotavírus humano', 'Hepatite A', 'HPV'] }
];

// GET /cities
app.get('/cities', (req, res) => {
  return res.status(200).json({ success: true, total: cities.length, data: cities });
});

// GET /cities/:id
app.get('/cities/:id', (req, res) => {
  const cityId = parseInt(req.params.id, 10);
  const city = cities.find(c => c.id === cityId);

  if (!city) {
    return res.status(404).json({ success: false, message: 'Cidade não encontrada.' });
  }
  return res.status(200).json({ success: true, data: city });
});

// GET /vaccination-points/:cityId
app.get('/vaccination-points/:cityId', (req, res) => {
  const cityId = parseInt(req.params.cityId, 10);
  const cityExists = cities.some(c => c.id === cityId);

  if (!cityExists) {
    return res.status(404).json({ success: false, message: 'Cidade não cadastrada.' });
  }

  const points = vaccinationPoints.filter(p => p.cityId === cityId);
  return res.status(200).json({ success: true, cityId, total: points.length, data: points });
});

// POST /vaccination-points
app.post('/vaccination-points', (req, res) => {
  const { cityId, name, address, hours, vaccines } = req.body;

  if (!cityId || !name || !address) {
    return res.status(400).json({
      success: false,
      message: 'Os campos Cidade, Nome e Endereço são obrigatórios.'
    });
  }

  const parsedCityId = parseInt(cityId, 10);
  const cityExists = cities.some(c => c.id === parsedCityId);

  if (!cityExists) {
    return res.status(404).json({ success: false, message: 'Cidade informada não encontrada.' });
  }

  const newPoint = {
    id: vaccinationPoints.length + 1,
    cityId: parsedCityId,
    name: name.trim(),
    address: address.trim(),
    hours: hours || '08:00 - 17:00',
    vaccines: Array.isArray(vaccines) && vaccines.length > 0 ? vaccines : ['Geral']
  };

  vaccinationPoints.push(newPoint);

  return res.status(201).json({
    success: true,
    message: 'Ponto de vacinação cadastrado com sucesso.',
    data: newPoint
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});