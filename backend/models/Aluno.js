const mongoose = require('mongoose');

// Este é o "molde" do aluno no banco de dados
const AlunoSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: [true, 'O nome do aluno é obrigatório'],
        trim: true // Remove espaços em branco antes e depois
    },
    turma: {
        type: String,
        required: [true, 'A turma é obrigatória']
    },
    // Vamos começar com 3 notas
    nota1: { type: Number, default: 0 },
    nota2: { type: Number, default: 0 },
    nota3: { type: Number, default: 0 }
    
    // Futuramente, podemos adicionar um campo de "media"
});

// Isso "exporta" o molde para que possamos usá-lo em outros arquivos
module.exports = mongoose.model('Aluno', AlunoSchema);