const testForm = document.getElementById('testForm');
const resultDiv = document.getElementById('result');
const listBtn = document.getElementById('listBtn');
const listDiv = document.getElementById('list');

const apiUrlElement = document.getElementById('apiUrl');
if (apiUrlElement) {
    apiUrlElement.textContent = window.location.origin;
}

testForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const descricao = document.getElementById('descricao').value;
    const status = document.getElementById('status').value;
    
    try {
        const response = await fetch('/tarefas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                Nome: nome,
                Descricao: descricao,
                Status: status
            })
        });
        
        const data = await response.json();
        
        resultDiv.className = 'show ' + (response.ok ? 'success' : 'error');
        
        if (response.ok) {
            resultDiv.innerHTML = `
                <strong>✅ Sucesso (${response.status} Created)</strong><br>
                <strong>ID:</strong> ${data.id}<br>
                <strong>Mensagem:</strong> ${data.message}<br>
                <pre>${JSON.stringify(data, null, 2)}</pre>
            `;
            testForm.reset();
        } else {
            resultDiv.innerHTML = `
                <strong>❌ Erro (${response.status})</strong><br>
                ${data.error}
            `;
        }
    } catch (error) {
        resultDiv.className = 'show error';
        resultDiv.innerHTML = `❌ Erro de conexão: ${error.message}`;
    }
});

listBtn.addEventListener('click', async () => {
    try {
        const response = await fetch('/tarefas');
        const data = await response.json();
        
        listDiv.className = 'show success';
        
        if (data.length === 0) {
            listDiv.innerHTML = '<strong>ℹ️ Nenhuma tarefa encontrada</strong>';
            return;
        }
        
        listDiv.innerHTML = `
            <strong>✅ Sucesso (${response.status} OK) - ${data.length} tarefa(s) encontrada(s)</strong><br><br>
            ${data.map(task => `
                <div class="task-item">
                    <h4>${task.Nome}</h4>
                    <p>${task.Descricao}</p>
                    <p><strong>Status:</strong> ${task.Status}</p>
                    <p class="task-id">ID: ${task.id}</p>
                </div>
            `).join('')}
        `;
    } catch (error) {
        listDiv.className = 'show error';
        listDiv.innerHTML = `❌ Erro ao carregar: ${error.message}`;
    }
});
