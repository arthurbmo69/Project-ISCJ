// /backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Isso "lê" seu arquivo .env
const alunoRoutes = require('./routes/alunoRoutes'); // <--- Linha 1 (Você já tinha)

// 1. Iniciar o App Express
const app = express();
const PORT = process.env.PORT || 5000;

// 2. Middlewares (Funções que rodam em todo pedido)
app.use(cors()); // Permite que seu frontend (localhost:5173) acesse esta API
app.use(express.json()); // Permite que o servidor entenda pedidos com corpo JSON

// --- Rotas Principais ---
// Diz ao Express para usar o arquivo de rotas de aluno
// para qualquer URL que comece com /api/alunos
app.use('/api/alunos', alunoRoutes); // <--- ESSA ERA A LINHA QUE FALTAVA

// 3. Conectar ao Banco de Dados (MongoDB Atlas)
// Usamos a variável que está no arquivo .env
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Conectado com Sucesso!');
        
        // 5. Só liga o servidor DEPOIS de conectar ao DB
        app.listen(PORT, () => {
            console.log(`Servidor rodando liso na porta ${PORT}`);
        });

    })
    .catch(err => {
        console.error('Erro ao conectar ao MongoDB:', err);
    });

// 4. Rota de Teste
// Quando alguém acessar http://localhost:5000/
app.get('/', (req, res) => {
    res.send('API da Escola no ar! 🚀');
});