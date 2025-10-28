let ListaDeNumeros = [];
let LimiteNumerosGerados = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela (tag, texto){
let campo = document.querySelector (tag);
campo.innerHTML = texto;
responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.3});
}

function exibirMensagemInicial() {
exibirTextoNaTela('h1','JOGO DO NUMERO SECRETO');
exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');
}
exibirMensagemInicial()


function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {

    exibirTextoNaTela('h1','ACERTOU!');
    let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativas';
    let mensagemTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativas}!`;

    exibirTextoNaTela('p',mensagemTentativa);
    document.getElementById('reiniciar').removeAttribute('disabled');

    } else {

        if (chute > numeroSecreto) {
        exibirTextoNaTela('h1', 'Você errou :(');
        exibirTextoNaTela('p', 'O número secreto é menor.');

        } else {
        exibirTextoNaTela('h1', 'Você errou :(');
        exibirTextoNaTela('p', 'O número secreto é maior.');
        }
    }
    tentativas++;
    limparCampo();

}


function numeroAleatorio() {
    let numeroEscolhido = parseInt (Math.random() * LimiteNumerosGerados + 1);
    let numerosGerados = ListaDeNumeros.length;

    if (numerosGerados == LimiteNumerosGerados) {

    ListaDeNumeros = [];

    }

    if (ListaDeNumeros.includes(numeroEscolhido)) {
        return numeroAleatorio();
    } else {
        ListaDeNumeros.push(numeroEscolhido);
        console.log(ListaDeNumeros);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = numeroAleatorio()
    limparCampo()
    tentativas =1;
    exibirMensagemInicial()
    document.getElementById('reiniciar').setAttribute('disabled',true);

}
