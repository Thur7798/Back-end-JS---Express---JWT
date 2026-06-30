# Back-end JS — Express — JWT

API REST desenvolvida em Node.js com Express, autenticação via JWT e bcrypt para hash de senhas.

## Tecnologias

- Node.js (ES Modules)
- Express
- JSON Web Token (jsonwebtoken)
- bcryptjs
- Nodemon

## Estrutura do Projeto

```
src/
├── controllers/
│   ├── usuarioController.js
│   └── alunosController.js
├── middleware/
│   └── authenticateJWT.js
└── routes/
    ├── usuarioRoutes.js
    └── alunosRoutes.js
server.js
```

## Instalação

```bash
npm install
npm run dev
```

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```
JWT_SECRET=sua_chave_secreta
```

## Endpoints

### Autenticação

| Método | Rota        | Descrição                  | Auth |
|--------|-------------|----------------------------|------|
| POST   | /register   | Registra um novo usuário   | Não  |
| POST   | /login      | Realiza login e retorna JWT| Não  |
| GET    | /protected  | Rota protegida de teste    | Sim  |

### Alunos

| Método | Rota             | Descrição                        | Auth |
|--------|------------------|----------------------------------|------|
| GET    | /alunos          | Lista todos os alunos            | Sim  |
| GET    | /alunos/medias   | Lista nome e média de cada aluno | Sim  |
| GET    | /alunos/aprovados| Lista nome e status de cada aluno| Sim  |
| GET    | /alunos/:id      | Busca aluno por ID               | Sim  |
| POST   | /alunos          | Cadastra um novo aluno           | Sim  |
| PUT    | /alunos/:id      | Edita dados de um aluno          | Sim  |
| DELETE | /alunos/:id      | Remove um aluno                  | Sim  |

## Exemplos de Requisição

### Registrar usuário
```json
POST /register
{
    "username": "admin",
    "password": "senha123"
}
```

### Login
```json
POST /login
{
    "username": "admin",
    "password": "senha123"
}
```

Resposta:
```json
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Cadastrar aluno
```json
POST /alunos
Authorization: Bearer <token>

{
    "id": 2,
    "nome": "Carlos",
    "ra": "SC1234567",
    "nota1": 8,
    "nota2": 6
}
```

### Editar aluno
```json
PUT /alunos/2
Authorization: Bearer <token>

{
    "nome": "Carlos Silva",
    "ra": "SC1234567",
    "nota1": 9,
    "nota2": 7
}
```

## Autenticação

As rotas protegidas exigem o token JWT no header da requisição:

```
Authorization: Bearer <token>
```

O token é obtido após o login e deve ser enviado em todas as requisições aos endpoints de alunos.

## Cálculo de Média e Status

A média é calculada com base em `nota1` e `nota2`:

```
média = (nota1 + nota2) / 2
```

| Média       | Status      |
|-------------|-------------|
| >= 6        | Aprovado    |
| < 6         | Reprovado   |