🚀 Projeto Sistema de Notas (MERN)

Uma aplicação web Full-Stack (MERN) para o gerenciamento de alunos e notas escolares. Este projeto permite cadastrar, editar, listar e excluir alunos, além de gerenciar suas notas e calcular a média.

💻 Tecnologias Utilizadas

MongoDB Atlas: Banco de dados NoSQL na nuvem.

Express.js: Framework do backend para criar a API RESTful.

React.js: Biblioteca do frontend para criar a interface de usuário (UI).

Node.js: Ambiente de execução do backend (servidor).

Mongoose: Para modelar os dados e conectar ao MongoDB.

Axios: Para fazer as requisições HTTP do frontend para o backend.

Vite: Ferramenta de build e servidor de desenvolvimento do frontend.

✨ Funcionalidades

CRUD de Alunos:

Create: Cadastrar novos alunos (nome, turma).

Read: Listar todos os alunos cadastrados.

Update: Editar informações dos alunos (nome, turma, notas 1, 2 e 3).

Delete: Excluir um aluno do sistema.

Cálculo de Média: A média das notas é calculada e exibida automaticamente na lista.

Interface Reativa: O formulário de cadastro se transforma em um formulário de edição ao clicar em "Editar".

🛠️ Como Rodar o Projeto

Você precisará de dois terminais rodando simultaneamente para que o frontend e o backend possam se comunicar.

Pré-requisitos

Node.js (versão LTS)

Git

Uma conta gratuita no MongoDB Atlas

1. Clonar o Repositório

git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
cd nome-do-repositorio


2. Configurar o Backend (Terminal 1)

Navegue até a pasta do backend:

cd backend


Instale as dependências:

npm install


Crie um arquivo chamado .env na raiz da pasta backend. Copie o conteúdo do .env.example abaixo e preencha com sua string de conexão do MongoDB Atlas.

Arquivo .env.example:

# Cole sua string de conexão do MongoDB Atlas aqui
# Substitua <password> pela sua senha e 'escolaDB' pelo nome do seu banco
MONGO_URI=mongodb+srv://seu-usuario:<password>@cluster0.xxxxx.mongodb.net/escolaDB?retryWrites=true&w=majority


Inicie o servidor do backend:

npm start


O servidor estará rodando em http://localhost:5000

3. Configurar o Frontend (Terminal 2)

Abra um novo terminal.

Navegue até a pasta do frontend (a partir da raiz do projeto):

cd frontend


Instale as dependências:

npm install


Inicie o servidor de desenvolvimento do frontend:

npm run dev


A aplicação estará rodando em http://localhost:5173

4. Acessar a Aplicação

Abra seu navegador e acesse http://localhost:5173/.