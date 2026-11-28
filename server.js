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
  { id: 13, cityId: 6, name: 'UBS Rocha Cavalcante', address: 'Rua Hermano Plech, Centro', hours: '08:00 - 16:00', vaccines: ['Febre amarela', 'Tr