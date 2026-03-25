# Task Manager API

API simples para gerenciamento de tarefas com autenticação de usuário.

Fiz esse projeto para praticar backend com Node.js, organização de código e integração com banco de dados.

---

## O que dá pra fazer

* Criar conta
* Fazer login
* Criar tarefas
* Listar suas tarefas
* Deletar tarefas

Cada usuário só vê as próprias tarefas.

---

## Tecnologias usadas

* Node.js
* Express
* MongoDB
* JWT
* bcrypt

---

## Como rodar

1. Instalar dependências:

```
npm install
```

2. Criar um arquivo `.env` na raiz:

```
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/taskdb
JWT_SECRET=qualquercoisa
```

3. Rodar o projeto:

```
npm run dev
```

---

## Rotas principais

### Criar usuário

POST `/auth/register`

```
{
  "name": "Gui",
  "email": "gui@email.com",
  "password": "123456"
}
```

---

### Login

POST `/auth/login`

Retorna um token.

---

### Criar tarefa

POST `/tasks`

Precisa mandar o token no header:

```
Authorization: SEU_TOKEN
```

Body:

```
{
  "text": "estudar react amanhã"
}
```

---

### Listar tarefas

GET `/tasks`

Também precisa do token.

---

### Deletar tarefa

DELETE `/tasks/:id`

---

## Observações

* As senhas são criptografadas
* As rotas de tarefas são protegidas
* O projeto está organizado por pastas (controllers, models, etc)

---

## Próximos passos

Quero melhorar esse projeto adicionando:

* edição de tarefas
* marcar como concluída
* integração com frontend

