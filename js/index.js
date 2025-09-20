/*
    OBJETIVO - quando clicarmos no botão, temos que:
    - Mostrar a imagem de fundo correspondente
    - Mostrar as informações correspondentes
    - Remover a classe 'selecionado' do botão anterior
    - Adicionar a classe 'selecionado' ao botão clicado
*/

// Passo 1 - Pegar os elementos HTML
const botoesCarrosel = document.querySelectorAll(".botao");
const imagens = document.querySelectorAll(".image");
const informacoes = document.querySelectorAll(".informacoes");

// Passo 2 - Identificar o clique do usuário em cada botão
botoesCarrosel.forEach((botao, indice) => {
    botao.addEventListener("click", () => {
        // Desativar a seleção do botão anterior
        desativarBotaoSelecionado();
        
        // Esconder a imagem e a informação ativas
        esconderImagemAtiva();
        esconderInformacoesAtiva();

        // Marcar o botão clicado como selecionado
        mostrarBotaoSelecionado(botao);
        
        // Mostrar a imagem e a informação correspondentes ao índice
        mostrarImagemFundo(indice);
        mostrarInformacoes(indice);
    });
});

function desativarBotaoSelecionado() {
    const botaoSelecionado = document.querySelector(".selecionado");
    if (botaoSelecionado) {
        botaoSelecionado.classList.remove("selecionado");
    }
}

function esconderImagemAtiva() {
    // Procura a imagem que está ativa e remove a classe
    const imagemAtiva = document.querySelector(".image.ativa");
    if (imagemAtiva) {
        imagemAtiva.classList.remove("ativa");
    }
}

function esconderInformacoesAtiva() {
    // Procura a informação que está ativa e remove a classe
    const informacoesAtiva = document.querySelector(".informacoes.ativa");
    if (informacoesAtiva) {
        informacoesAtiva.classList.remove("ativa");
    }
}

function mostrarBotaoSelecionado(botao) {
    botao.classList.add("selecionado");
}

function mostrarImagemFundo(indice) {
    imagens[indice].classList.add("ativa");
}

function mostrarInformacoes(indice) {
    informacoes[indice].classList.add("ativa");
}