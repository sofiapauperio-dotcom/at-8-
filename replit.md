# API RESTful - Sistema de Tarefas

## Visão Geral
API RESTful completa com operações CRUD (Create, Read, Update, Delete) conectada ao Airtable como banco de dados. Projeto focado no desenvolvimento de APIs profissionais com testes via Postman.

## Objetivo do Projeto
Desenvolver uma API RESTful completa demonstrando:
- ✅ Desenvolvimento de APIs RESTful completas
- ✅ Conexão e manipulação de banco de dados (Airtable) via backend
- ✅ Implementação de rotas para cada verbo HTTP (POST, GET, PUT, DELETE, PATCH)
- ✅ Preparado para testes com ferramentas profissionais como Postman

## Tecnologias Utilizadas
- **Backend**: Node.js com Express
- **Banco de Dados**: Airtable API
- **Frontend**: HTML, CSS, JavaScript (documentação interativa)
- **Gerenciamento de Secrets**: dotenv

## Modelagem de Dados

### Entidade: Tarefa
| Campo | Tipo | Descrição | Obrigatório |
|-------|------|-----------|-------------|
| Nome | String | Nome da tarefa | ✅ Sim |
| Descricao | String | Descrição detalhada | ✅ Sim |
| Status | String | Status da tarefa | ✅ Sim |

## Endpoints da API (CRUD Completo)

### 1. CREATE - Criar Nova Tarefa
**POST /tarefas**
- Cria um novo registro no banco de dados
- Body: JSON com campos Nome, Descricao, Status
- Resposta: 201 Created com ID do registro criado

### 2. READ ALL - Listar Todas as Tarefas
**GET /tarefas**
- Lista todos os registros do banco
- Resposta: 200 OK com array de tarefas

### 3. READ ONE - Buscar Tarefa por ID
**GET /tarefas/:id**
- Busca um registro específico por ID
- Resposta: 200 OK com dados da tarefa ou 404 Not Found

### 4. UPDATE - Atualizar Tarefa Completa
**PUT /tarefas/:id**
- Atualiza completamente um registro (requer todos os campos)
- Body: JSON com todos os campos
- Resposta: 200 OK com dados atualizados

### 5. DELETE - Remover Tarefa
**DELETE /tarefas/:id**
- Remove um registro do banco
- Resposta: 204 No Content

### BÔNUS: UPDATE PARCIAL
**PATCH /tarefas/:id**
- Atualiza parcialmente um registro (campos opcionais)
- Body: JSON com campos a serem atualizados
- Resposta: 200 OK com dados atualizados

## Estrutura do Projeto
```
.
├── index.js              # Servidor Express com todas as rotas CRUD
├── public/               # Documentação interativa da API
│   ├── index.html       # Página de documentação
│   ├── styles.css       # Estilos da documentação
│   └── app.js           # Testes interativos da API
├── package.json         # Dependências do projeto
└── replit.md           # Este arquivo
```

## Configuração (Secrets)
O projeto usa as seguintes variáveis de ambiente:
- `AIRTABLE_API_KEY`: Token de autenticação do Airtable
- `AIRTABLE_BASE_ID`: ID da base de dados no Airtable
- `AIRTABLE_TABLE_NAME`: Nome da tabela onde os dados são armazenados

## Como Testar com Postman

1. **Abra o Postman**
2. **Configure a URL base**: Use a URL do seu projeto Replit
3. **Selecione o método HTTP** apropriado (GET, POST, PUT, DELETE, PATCH)
4. **Para POST/PUT/PATCH**: 
   - Vá em Body → raw → JSON
   - Adicione o JSON com os dados
5. **Clique em Send** para executar a requisição
6. **Verifique a resposta** e o código de status HTTP

## Códigos de Status HTTP
- **200 OK**: Requisição bem-sucedida (GET, PUT, PATCH)
- **201 Created**: Recurso criado com sucesso (POST)
- **204 No Content**: Recurso deletado com sucesso (DELETE)
- **400 Bad Request**: Dados inválidos ou campos obrigatórios faltando
- **404 Not Found**: Recurso não encontrado
- **500 Internal Server Error**: Erro no servidor

## Exemplos de Uso

### Criar Tarefa (POST)
```bash
POST /tarefas
Content-Type: application/json

{
  "Nome": "Implementar API",
  "Descricao": "Criar endpoints RESTful",
  "Status": "Em Andamento"
}
```

### Listar Tarefas (GET)
```bash
GET /tarefas
```

### Buscar Tarefa (GET)
```bash
GET /tarefas/recXXXXXXXXXX
```

### Atualizar Tarefa (PUT)
```bash
PUT /tarefas/recXXXXXXXXXX
Content-Type: application/json

{
  "Nome": "API Finalizada",
  "Descricao": "Endpoints RESTful completos",
  "Status": "Concluído"
}
```

### Deletar Tarefa (DELETE)
```bash
DELETE /tarefas/recXXXXXXXXXX
```

## Última Atualização
16 de outubro de 2025 - API RESTful completa com documentação para Postman
