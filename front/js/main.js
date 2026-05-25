/**
 * main.js - Responsável pela lógica de carregamento de dados da API
 */

function carregarMateriais() {
    const container = document.getElementById('area-materiais');
    
    // Indicador visual de carregamento
    container.innerHTML = `
        <div class="col-12 text-center mt-5">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Carregando...</span>
            </div>
            <p>Buscando materiais...</p>
        </div>
    `;

    // Chamada correta para a API na pasta server/
    fetch('../server/api/api.php?acao=listar_materiais')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro na rede: ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            // Verifica se o retorno é um array ou se contém erro
            if (data.erro) {
                container.innerHTML = `<div class="col-12 alert alert-danger">${data.erro}</div>`;
                return;
            }

            if (data.length === 0) {
                container.innerHTML = '<div class="col-12 text-center text-muted">Nenhum material encontrado.</div>';
                return;
            }

            // Renderiza os cards
            container.innerHTML = data.map(item => `
                <div class="col-md-4 col-sm-6">
                    <div class="card h-100 shadow-sm border-0">
                        <div class="card-body">
                            <h5 class="card-title text-primary">${item.titulo}</h5>
                            <h6 class="card-subtitle mb-2 text-muted small">${item.tipo}</h6>
                            <a href="${item.url_conteudo}" target="_blank" class="btn btn-sm btn-outline-primary mt-3">Acessar Conteúdo</a>
                        </div>
                    </div>
                </div>
            `).join('');
        })
        .catch(error => {
            console.error('Erro:', error);
            container.innerHTML = `
                <div class="col-12 alert alert-danger">
                    Erro ao conectar com o servidor. Verifique o console.
                </div>
            `;
        });
}