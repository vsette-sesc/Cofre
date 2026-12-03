let senhaSecreta = Math.floor(Math.random() * 50) + 1;

let tentativas = 0;
let tentativasRestantes = 7;
let tempoVitoria;

// Lista de falas e sprites integrando a entrada na casa
const dialogos = [
    { 
        nome: "Gatinho", 
        texto: "Você. Preciso dos seus polegares.",
        sprite: "imagens/gato-assustado.png"
    },
    { 
        nome: "Gatinho", 
        texto: "Temos uma emergência. Meus petiscos estão no cofre, e a senha... sumiu da minha cabeça.",
        sprite: "imagens/gato-suplicando.png"
    },
    { 
        nome: "Gatinho", 
        texto: "Mas calma, eu lembro de uma coisa! É um número de 1 a 50. O cofre te dá 7 tentativas. Moleza, né?",
        sprite: "imagens/gato-feliz.png"
    },
    { 
        nome: "Gatinho", 
        texto: "Bom, já ajudei demais. Vou cochilar na estante. Me acorde quando tiver petisco.",
        sprite: "imagens/gato-sonolento.png"
    }
];

let indiceAtual = 0;

function proximaFala() {
    indiceAtual++;
    
    const elementoTexto = document.getElementById("textoFalas");
    const elementoNome = document.getElementById("nomePersonagem");
    const elementoSprite = document.getElementById("spriteGato");
    const caixaDialogo = document.getElementById("caixaDialogo");
    const cenario = document.getElementById("cenario");

    if (indiceAtual < dialogos.length) {
        elementoNome.innerText = dialogos[indiceAtual].nome;
        elementoTexto.innerText = dialogos[indiceAtual].texto;
        elementoSprite.src = dialogos[indiceAtual].sprite;
    } else {
        // Fim da conversa: tira a classe 'externo' para entrar na casa (mostrando o fundo interno)
        cenario.classList.remove("externo");
        
        // Esconde o diálogo flutuante e libera o jogo do cofre
        caixaDialogo.classList.add("escondido");
        document.getElementById("numero").focus();
    }
}

// Atalho para enviar com a tecla Enter
document.getElementById("numero").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        document.getElementById("botaoTentar").click();
    }
});

function verificarNumero() {
    let numeroDigitado = Number(document.getElementById("numero").value);

    let mensagem = document.getElementById("mensagem");
    let contador = document.getElementById("tentativas");
    let campo = document.getElementById("numero");

    if (
        campo.value === "" ||
        numeroDigitado < 1 ||
        numeroDigitado > 50 ||
        !Number.isInteger(numeroDigitado)
    ) {
        mensagem.innerText = "Digite um número inteiro entre 1 e 50!";
        return;
    }

    if (tentativasRestantes <= 0) {
        return;
    }

    tentativas++;
    tentativasRestantes--;

    if (numeroDigitado === senhaSecreta) {
        mensagem.innerText = "Você descobriu a senha!";
        document.getElementById("botaoTentar").disabled = true;
        contador.innerText = "Tentativas restantes: " + tentativasRestantes;
        campo.value = "";

        let animacao = document.getElementById("animacaoCofre");
        animacao.src = "imagens/cofre-abrindo.gif";
        animacao.style.display = "block";

        document.getElementById("resultado").innerText =
            "Você acertou em " + tentativas + " tentativa(s)!";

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

    contador.innerText = "Tentativas restantes: " + tentativasRestantes;

    if (tentativasRestantes <= 2) {
        contador.classList.add("alerta");
    }

    if (tentativasRestantes === 0) {
        mensagem.innerText = "Suas tentativas acabaram!";
        document.getElementById("botaoTentar").disabled = true;
        document.getElementById("botaoReiniciar").style.display = "block";
    }

    campo.value = "";
    campo.focus();
}

function reiniciarJogo() {
    clearTimeout(tempoVitoria);

    senhaSecreta = Math.floor(Math.random() * 50) + 1;
    tentativas = 0;
    tentativasRestantes = 7;
    indiceAtual = 0;

    // Volta o cenário para o lado de fora e reinicia a abertura
    document.getElementById("cenario").classList.add("externo");
    document.getElementById("caixaDialogo").classList.remove("escondido");
    document.getElementById("nomePersonagem").innerText = dialogos[0].nome;
    document.getElementById("textoFalas").innerText = dialogos[0].texto;
    document.getElementById("spriteGato").src = dialogos[0].sprite;

    document.getElementById("numero").value = "";
    document.getElementById("mensagem").innerText = "Digite um número para começar!";
    document.getElementById("tentativas").innerText = "Tentativas restantes: 7";
    document.getElementById("tentativas").classList.remove("alerta");

    let animacao = document.getElementById("animacaoCofre");
    animacao.style.display = "none";
    animacao.src = "";
    animacao.src = "imagens/cofre-abrindo.gif";

    document.getElementById("botaoTentar").disabled = false;
    document.getElementById("botaoReiniciar").style.display = "none";
    document.getElementById("overview").classList.remove("ativo");
}