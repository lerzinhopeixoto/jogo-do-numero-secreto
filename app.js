let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroSecreto();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    responsiveVoice.speak(texto, "Portuguese Female", {
        rate: 1.2
    });
}

function gerarNumeroSecreto(){
    if (listaDeNumerosSorteados.length === numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    let numeroEscolhido = Math.floor(Math.random() * numeroLimite) + 1;

    if(listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroSecreto();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log("Lista de números sorteados:", listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

exibirTextoNaTela("h1","Jogo do número secreto");
exibirTextoNaTela("p",`Escolha um número entre 1 e ${numeroLimite}`);

function verificarChute(){ 
    let chute = parseInt(document.querySelector("input").value);

    if (isNaN(chute)) {
        exibirTextoNaTela("p","Por favor, digite um número válido!");
        return;
    }

    if(chute === numeroSecreto){
        exibirTextoNaTela("h1","Parabéns, você acertou!");

        let palavraTentativas = tentativas > 1 ? "tentativas" : "tentativa";
        exibirTextoNaTela("p",`Você acertou o número secreto em ${tentativas} ${palavraTentativas}!`);

        document.getElementById("reiniciar").removeAttribute("disabled");
        limparCampo();
    } else {
        if(chute > numeroSecreto){
            exibirTextoNaTela("h1","O número secreto é menor!");
        } else {
            exibirTextoNaTela("h1","O número secreto é maior!");
        }

        tentativas++;
        limparCampo();
    }
}

function limparCampo(){
    let campo = document.querySelector("input");
    campo.value = "";
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroSecreto();
    tentativas = 1;

    exibirTextoNaTela("h1","Jogo do número secreto");
    exibirTextoNaTela("p",`Escolha um número entre 1 e ${numeroLimite}`);

    document.getElementById("reiniciar").setAttribute("disabled", "true");
    limparCampo();
}