const express = require('express');
const router = express.Router();
const Aluno = require('../models/Aluno'); // Importamos o "molde"

// --- ROTA 1: CRIAR um novo aluno (POST /api/alunos) ---
router.post('/', async (req, res) => {
    try {
        const novoAluno = new Aluno(req.body);
        await novoAluno.save(); 
        res.status(201).json(novoAluno); 
    } catch (err) {
        res.status(400).json({ message: 'Erro ao criar aluno', error: err.message });
    }
});

// --- ROTA 2: LISTAR todos os alunos (GET /api/alunos) ---
router.get('/', async (req, res) => {
    try {
        const { nome } = req.query; 

        let filtro = {};
        if (nome) {
            filtro.nome = { $regex: nome, $options: 'i' };
        }

        const alunos = await Aluno.find(filtro); 
        res.status(200).json(alunos);
    } catch (err) {
        res.status(500).json({ message: 'Erro ao buscar alunos', error: err.message });
    }
});

// --- ROTA 3: ATUALIZAR um aluno (PUT /api/alunos/:id) ---
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const alunoAtualizado = await Aluno.findByIdAndUpdate(id, req.body, {
            new: true, 
            runValidators: true 
        });

        if (!alunoAtualizado) {
            return res.status(404).json({ message: 'Aluno não encontrado' });
        }
        
        res.status(200).json(alunoAtualizado);
    } catch (err) {
        res.status(400).json({ message: 'Erro ao atualizar aluno', error: err.message });
    }
});

// --- ROTA 4: DELETAR um aluno (DELETE /api/alunos/:id) ---
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        const alunoDeletado = await Aluno.findByIdAndDelete(id);

        if (!alunoDeletado) {
            return res.status(404).json({ message: 'Aluno não encontrado' });
        }
        
        // Responde com uma mensagem de sucesso
        res.status(200).json({ message: 'Aluno deletado com sucesso' });
    } catch (err) {
        res.status(500).json({ message: 'Erro ao deletar aluno', error: err.message });
    }
});

// Exporta o "roteador" com as 4 rotas que criamos
module.exports = router;