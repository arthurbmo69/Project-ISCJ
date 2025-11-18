import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/alunos';

// --- NOVO ---
// Objeto com os campos vazios, para limpar o formulário
const formVazio = {
  nome: '',
  turma: '',
  nota1: 0,
  nota2: 0,
  nota3: 0
};

function App() {
  const [alunos, setAlunos] = useState([]);
  
  // --- ATUALIZADO ---
  // "formData" agora guarda TODOS os campos do formulário (nome, turma, notas)
  const [formData, setFormData] = useState(formVazio);
  
  // --- NOVO ---
  // "alunoAtual" guarda o aluno que está sendo editado.
  // Se for 'null', o formulário está em modo "Cadastrar".
  const [alunoAtual, setAlunoAtual] = useState(null);

  useEffect(() => {
    buscarAlunos();
  }, []);

  const buscarAlunos = async () => {
    try {
      const response = await axios.get(API_URL);
      setAlunos(response.data);
    } catch (error) {
      console.error('Erro ao buscar alunos:', error);
    }
  };

  // --- NOVO ---
  // Função ÚNICA para lidar com qualquer mudança no formulário
  const handleFormChange = (e) => {
    const { name, value, type } = e.target;
    
    // Atualiza o 'formData' com o novo valor
    setFormData(prevData => ({
      ...prevData,
      // Converte para número se o campo for type="number"
      [name]: type === 'number' ? (parseFloat(value) || 0) : value
    }));
  };
  
  // --- LÓGICA ATUALIZADA ---
  // Chamada quando o formulário é enviado
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    
    try {
      if (alunoAtual) {
        // --- MODO EDITAR (PUT) ---
        // Se 'alunoAtual' EXISTE, estamos editando.
        // Manda os dados do 'formData' para a rota PUT
        await axios.put(`${API_URL}/${alunoAtual._id}`, formData);
      } else {
        // --- MODO CADASTRAR (POST) ---
        // Se 'alunoAtual' é NULL, estamos criando.
        // Manda os dados do 'formData' para a rota POST
        await axios.post(API_URL, formData);
      }
      
      buscarAlunos(); // Atualiza a lista
      handleCancelEdit(); // Limpa o formulário

    } catch (error) {
      console.error('Erro ao salvar aluno:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este aluno?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        buscarAlunos();
      } catch (error) {
        console.error('Erro ao deletar aluno:', error);
      }
    }
  };

  // --- NOVO ---
  // Chamada quando o botão verde "Editar" é clicado
  const handleEditClick = (aluno) => {
    setAlunoAtual(aluno); // Define o aluno que está sendo editado
    setFormData(aluno);   // Preenche o formulário com os dados desse aluno
  };

  // --- NOVO ---
  // Chamada quando o botão "Cancelar" é clicado
  const handleCancelEdit = () => {
    setAlunoAtual(null);  // Limpa o aluno em edição
    setFormData(formVazio); // Limpa o formulário
  };


  return (
    <div className="container">
      <header>
        <h1>Sistema de Notas da Escola</h1>
      </header>

      <main>
        {/* --- FORMULÁRIO ATUALIZADO --- */}
        <section className="form-container">
          {/* O Título agora muda dependendo do modo */}
          <h2>{alunoAtual ? 'Editar Aluno' : 'Cadastrar Novo Aluno'}</h2>
          
          <form onSubmit={handleSubmit}>
            {/* Nome e Turma usam 'handleFormChange' e 'formData' */}
            <div className="form-group">
              <label htmlFor="nome">Nome do Aluno:</label>
              <input
                type="text"
                id="nome"
                name="nome" // 'name' é importante para o handleFormChange
                value={formData.nome}
                onChange={handleFormChange}
                placeholder="Digite o nome completo"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="turma">Turma:</label>
              <input
                type="text"
                id="turma"
                name="turma"
                value={formData.turma}
                onChange={handleFormChange}
                placeholder="Ex: 9A"
                required
              />
            </div>

            {/* --- NOVOS CAMPOS DE NOTA --- */}
            <div className="form-group-notas">
              <div className="form-group">
                <label htmlFor="nota1">Nota 1:</label>
                <input
                  type="number"
                  id="nota1"
                  name="nota1"
                  value={formData.nota1}
                  onChange={handleFormChange}
                  step="0.1" // Permite notas decimais (ex: 8.5)
                  min="0"
                  max="10"
                />
              </div>
              <div className="form-group">
                <label htmlFor="nota2">Nota 2:</label>
                <input
                  type="number"
                  id="nota2"
                  name="nota2"
                  value={formData.nota2}
                  onChange={handleFormChange}
                  step="0.1"
                  min="0"
                  max="10"
                />
              </div>
              <div className="form-group">
                <label htmlFor="nota3">Nota 3:</label>
                <input
                  type="number"
                  id="nota3"
                  name="nota3"
                  value={formData.nota3}
                  onChange={handleFormChange}
                  step="0.1"
                  min="0"
                  max="10"
                />
              </div>
            </div>

            {/* --- BOTÕES ATUALIZADOS --- */}
            <div className="form-actions">
              {/* O texto do botão agora muda */}
              <button type="submit" className="btn-submit">
                {alunoAtual ? 'Atualizar Aluno' : 'Salvar Aluno'}
              </button>
              
              {/* Botão "Cancelar" só aparece se estiver editando */}
              {alunoAtual && (
                <button 
                  type="button" 
                  className="btn-cancel"
                  onClick={handleCancelEdit}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        {/* --- LISTA DE ALUNOS ATUALIZADA --- */}
        <section className="list-container">
          <h2>Alunos Cadastrados</h2>
          <div className="aluno-list">
            <div className="aluno-item header">
              <span>Nome</span>
              <span>Turma</span>
              <span>Média</span>
              <span>Ações</span>
            </div>

            {alunos.length === 0 ? (
              <p>Nenhum aluno cadastrado ainda.</p>
            ) : (
              alunos.map((aluno) => (
                <div key={aluno._id} className="aluno-item">
                  <span>{aluno.nome}</span>
                  <span>{aluno.turma}</span>
                  <span>
                    {((aluno.nota1 + aluno.nota2 + aluno.nota3) / 3).toFixed(1)}
                  </span>
                  <div className="actions">
                    {/* Botão "Editar" agora chama 'handleEditClick' */}
                    <button 
                      className="btn-action btn-edit"
                      onClick={() => handleEditClick(aluno)}
                    >
                      Editar
                    </button>
                    <button 
                      className="btn-action btn-delete"
                      onClick={() => handleDelete(aluno._id)} 
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;