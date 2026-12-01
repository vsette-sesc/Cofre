
// ESCOLHER UM NÚMERO ALEATÓRIO

let senhaSecreta = Math.floor(Math.random() * 50) + 1;

// CONTROLE DO JOGO

let tentativas = 0;
let tentativasRestantes = 7;

// CONTROLAR O TEMPO DA ANIMAÇÃO

let tempoVitoria;


// FUNÇÃO PARA VERIFICAR O NÚMERO

function verificarNumero() {

    let numeroDigitado = Number(document.getElementById("numero").value);

    let mensagem = document.getElementById("mensagem");
    let contador = document.getElementById("tentativas");
    let campo = document.getElementById("numero");

    // VERIFICAR SE O NÚMERO É VÁLIDO

    if (
        campo.value === "" ||
        numeroDigitado < 1 ||
        numeroDigitado > 50 ||
        !Number.isInteger(numeroDigitado)
    ) {

        mensagem.innerText = "Digite um número inteiro entre 1 e 50!";
        return;
    }

    // VERIFICAR SE AINDA EXISTEM TENTATIVAS

    if (tentativasRestantes <= 0) {
        return;
    }

    // CONTAR A TENTATIVA

    tentativas++;
    tentativasRestantes--;

    // COMPARAR COM A SENHA SECRETA

    if (numeroDigitado === senhaSecreta) {

        mensagem.innerText = "Você descobriu a senha!";

        // DESATIVAR O BOTÃO

        document.getElementById("botaoTentar").disabled = true;

        // ATUALIZAR O CONTADOR

        contador.innerText = "Tentativas restantes: " + tentativasRestantes;

        // LIMPAR O CAMPO

        campo.value = "";

        // INICIAR A ANIMAÇÃO DO COFRE

        let animacao = document.getElementById("animacaoCofre");

        animacao.src = "imagens/cofre-abrindo.gif";
        animacao.style.display = "block";

        // PREPARAR A MENSAGEM DE VITÓRIA

        document.getElementById("resultado").innerText =
            "Você acertou em " + tentativas + " tentativa(s)!";

        // MOSTRAR A CAIXA DE VITÓRIA DEPOIS DA ANIMAÇÃO

        tempoVitoria = setTimeout(function() {

            document.getElementById("overview").classList.add("ativo");

        }, 2200);

        return;
    }

    else if (numeroDigitado < senhaSecreta) {

        mensagem.innerText = "A senha é maior!";

    }

    else {

        mensagem.innerText = "A senha é menor!";

    }

    // ATUALIZAR TENTATIVAS RESTANTES

    contador.innerText = "Tentativas restantes: " + tentativasRestantes;

    // ALERTA VISUAL QUANDO RESTAREM DUAS TENTATIVAS

    if (tentativasRestantes <= 2) {

        contador.classList.add("alerta");

    }

    // VERIFICAR SE AS TENTATIVAS ACABARAM

    if (tentativasRestantes === 0) {

        mensagem.innerText = "Suas tentativas acabaram!";

        document.getElementById("botaoTentar").disabled = true;

        document.getElementById("botaoReiniciar").style.display = "block";

    }

    // LIMPAR O CAMPO

    campo.value = "";

}


// FUNÇÃO PARA REINICIAR O JOGO

function reiniciarJogo() {

    // CANCELAR O TEMPO DA VITÓRIA, SE NECESSÁRIO

    clearTimeout(tempoVitoria);

    // GERAR UMA NOVA SENHA

    senhaSecreta = Math.floor(Math.random() * 50) + 1;

    tentativas = 0;
    tentativasRestantes = 7;

    // LIMPAR O CAMPO

    document.getElementById("numero").value = "";

    // RESTAURAR AS MENSAGENS

    document.getElementById("mensagem").innerText =
        "Digite um número para começar!";

    document.getElementById("tentativas").innerText =
        "Tentativas restantes: 7";

    document.getElementById("tentativas").classList.remove("alerta");

    // REINICIAR A ANIMAÇÃO DO COFRE

    let animacao = document.getElementById("animacaoCofre");

    animacao.style.display = "none";
    animacao.src = "";
    animacao.src = "imagens/cofre-abrindo.gif";

    // REATIVAR O BOTÃO

    document.getElementById("botaoTentar").disabled = false;

    // ESCONDER O BOTÃO DE REINICIAR

    document.getElementById("botaoReiniciar").style.display = "none";

    // FECHAR A CAIXA DE VITÓRIA

    document.getElementById("overview").classList.remove("ativo");

}
