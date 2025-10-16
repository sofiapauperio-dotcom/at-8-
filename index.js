// index.js

// 1. Configurações Iniciais e Carregamento de Variáveis
require('dotenv').config(); // Carrega as variáveis de ambiente (do Replit Secrets)

const express = require('express');
const airtable = require('airtable');
const app = express();

const BASE_ID = process.env.AIRTABLE_BASE_ID;
const TABLE_NAME = process.env.AIRTABLE_TABLE_NAME;
const PORT = 5000;

// Configuração do AirTable com seu token
airtable.configure({
    apiKey: process.env.AIRTABLE_API_KEY
});

const base = airtable.base(BASE_ID);
const tarefasTable = base(TABLE_NAME);

// Middleware: Permite que a API entenda requisições JSON
app.use(express.json());

// Middleware: Servir arquivos estáticos da pasta public
app.use(express.static('public'));

// --- ROTAS CRUD (TAREFAS) ---

// 🎯 POST /tarefas: Criar um novo registro (C - Create)
app.post('/tarefas', async (req, res) => {
    try {
        const { Nome, Descricao, Status } = req.body;
        // Validação básica para garantir dados
        if (!Nome || !Descricao || !Status) {
            return res.status(400).json({ error: 'Os campos Nome, Descricao e Status são obrigatórios.' });
        }

        // Cria o registro no AirTable
        const record = await tarefasTable.create([
            { fields: { Nome, Descricao, Status } }
        ]);

        // Retorna o status 201 Created
        res.status(201).json({ 
            message: 'Tarefa criada com sucesso!',
            id: record[0].id,
            fields: record[0].fields
        });
    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
        res.status(500).json({ error: 'Erro interno do servidor ao criar a tarefa.' });
    }
});

// 🎯 GET /tarefas: Listar todos os registros (R - Read All)
app.get('/tarefas', async (req, res) => {
    try {
        const records = await tarefasTable.select({
            // Pode ordenar ou filtrar aqui, mas vamos pegar todos por simplicidade
        }).all();

        // Formata a resposta para incluir o ID do AirTable
        const tarefas = records.map(record => ({
            id: record.id,
            ...record.fields
        }));

        // Retorna o status 200 OK
        res.status(200).json(tarefas);
    } catch (error) {
        console.error('Erro ao listar tarefas:', error);
        res.status(500).json({ error: 'Erro interno do servidor ao listar tarefas.' });
    }
});

// 🎯 GET /tarefas/:id: Buscar um registro por seu ID (R - Read One)
app.get('/tarefas/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const record = await tarefasTable.find(id); // Tenta buscar o registro

        // Retorna 404 se não encontrar (O Airtable lança erro se não encontra)
        if (!record) { 
            return res.status(404).json({ error: 'Tarefa não encontrada.' });
        }

        // Retorna o status 200 OK
        res.status(200).json({ id: record.id, ...record.fields });
    } catch (error) {
        // Trata o erro 404 que o Airtable lança
        if (error.statusCode === 404) {
             return res.status(404).json({ error: 'Tarefa não encontrada.' });
        }
        console.error('Erro ao buscar tarefa:', error);
        res.status(500).json({ error: 'Erro interno do servidor ao buscar tarefa.' });
    }
});


// 🎯 PUT /tarefas/:id: Atualizar COMPLETAMENTE um registro (U - Update Full)
app.put('/tarefas/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { Nome, Descricao, Status } = req.body;

        // Requer todos os campos para PUT (Atualização Completa)
        if (!Nome || !Descricao || !Status) {
            return res.status(400).json({ error: 'Os campos Nome, Descricao e Status são obrigatórios para PUT (Atualização Completa).' });
        }

        const updatedRecord = await tarefasTable.update([
            { id, fields: { Nome, Descricao, Status } }
        ]);

        // Retorna o status 200 OK
        res.status(200).json({ 
            message: 'Tarefa atualizada com sucesso (PUT)!',
            id: updatedRecord[0].id,
            fields: updatedRecord[0].fields
        });

    } catch (error) {
        if (error.statusCode === 404) {
             return res.status(404).json({ error: 'Tarefa não encontrada para atualização.' });
        }
        console.error('Erro ao atualizar tarefa (PUT):', error);
        res.status(500).json({ error: 'Erro interno do servidor ao atualizar a tarefa.' });
    }
});


// 🎯 DELETE /tarefas/:id: Remover um registro (D - Delete)
app.delete('/tarefas/:id', async (req, res) => {
    try {
        const id = req.params.id;

        await tarefasTable.destroy([id]); // Remove o registro

        // Retorna o status 204 No Content (padrão para sucesso na deleção)
        res.status(204).send(); 

    } catch (error) {
        if (error.statusCode === 404) {
             return res.status(404).json({ error: 'Tarefa não encontrada para remoção.' });
        }
        console.error('Erro ao remover tarefa:', error);
        res.status(500).json({ error: 'Erro interno do servidor ao remover a tarefa.' });
    }
});


// 🥇 DESAFIO BÔNUS: PATCH /tarefas/:id (Atualização Parcial)
app.patch('/tarefas/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const fieldsToUpdate = req.body; // Aceita qualquer campo enviado

        if (Object.keys(fieldsToUpdate).length === 0) {
            return res.status(400).json({ error: 'Nenhum campo fornecido para atualização parcial.' });
        }

        // Usa o método update para PATCH no AirTable
        const updatedRecord = await tarefasTable.update([
            { id, fields: fieldsToUpdate }
        ]);

        // Retorna o status 200 OK
        res.status(200).json({ 
            message: 'Tarefa atualizada parcialmente com sucesso (PATCH)!',
            id: updatedRecord[0].id,
            fields: updatedRecord[0].fields
        });

    } catch (error) {
        if (error.statusCode === 404) {
             return res.status(404).json({ error: 'Tarefa não encontrada para atualização parcial.' });
        }
        console.error('Erro ao atualizar tarefa (PATCH):', error);
        res.status(500).json({ error: 'Erro interno do servidor ao atualizar a tarefa parcialmente.' });
    }
});


// Inicia o servidor do Express na porta 3000
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});