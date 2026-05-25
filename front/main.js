document.addEventListener("DOMContentLoaded", () => {
    const tabuleiro = document.getElementById('chess-board-container');

    if (!tabuleiro) return;

    let pecaSelecionada = null;
    let casaSelecionada = null;
    let turnoAtual = 'branco';

    const estadoInicial = [
        ['♜','♞','♝','♛','♚','♝','♞','♜'],
        ['♟','♟','♟','♟','♟','♟','♟','♟'],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['','','','','','','',''],
        ['♙','♙','♙','♙','♙','♙','♙','♙'],
        ['♖','♘','♗','♕','♔','♗','♘','♖']
    ];

    const pecasPretas = ['♜', '♞', '♝', '♛', '♚', '♟'];
    const pecasBrancas = ['♖', '♘', '♗', '♕', '♔', '♙'];

    function criarTabuleiro() {
        tabuleiro.innerHTML = '';
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const casa = document.createElement('div');
                casa.classList.add('casa', (r + c) % 2 === 0 ? 'bege' : 'marrom');
                casa.dataset.linha = r;
                casa.dataset.coluna = c;
                casa.innerText = estadoInicial[r][c];
                casa.addEventListener('click', tratarClique);
                tabuleiro.appendChild(casa);
            }
        }
    }

    function tratarClique(e) {
        const casa = e.currentTarget;
        const peca = casa.innerText;
        const linha = parseInt(casa.dataset.linha);
        const coluna = parseInt(casa.dataset.coluna);
        
        if (pecaSelecionada) {
            if (casa === casaSelecionada) { limparSelecao(); return; }
            estadoInicial[linha][coluna] = pecaSelecionada;
            estadoInicial[parseInt(casaSelecionada.dataset.linha)][parseInt(casaSelecionada.dataset.coluna)] = '';
            turnoAtual = (turnoAtual === 'branco') ? 'preto' : 'branco';
            limparSelecao();
            criarTabuleiro();
            return;
        }

        if ((turnoAtual === 'branco' && pecasBrancas.includes(peca)) || (turnoAtual === 'preto' && pecasPretas.includes(peca))) {
            limparSelecao();
            pecaSelecionada = peca;
            casaSelecionada = casa;
            casa.classList.add('selecionada');
        }
    }

    function limparSelecao() {
        if (casaSelecionada) casaSelecionada.classList.remove('selecionada');
        pecaSelecionada = null;
        casaSelecionada = null;
    }

    criarTabuleiro();
});