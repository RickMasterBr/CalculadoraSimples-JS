let valorAtual = "";
let valorSalvo = "";
let operacao = null;

const visor = document.getElementById('visor');

function mostrarNaTela(conteudo) {
    visor.innerText = conteudo.replace('.', ',');
}

function adicionarNumero(numero) {
    if (numero === '.' && valorAtual.includes('.')) return;
    valorAtual = valorAtual + numero;
    mostrarNaTela(valorAtual);
}

function escolherOperacao(sinal) {
    if (valorAtual === "") return;
    operacao = sinal;
    valorSalvo = valorAtual;
    valorAtual = "";
    mostrarNaTela(sinal);
}

function calcular() {
    if (operacao === null || valorAtual === "") return;

    let numero1 = parseFloat(valorSalvo);
    let numero2 = parseFloat(valorAtual);
    let resultado = 0;

    switch(operacao) {
        case '+':
            resultado = numero1 + numero2;
            break;
        case '-':
            resultado = numero1 - numero2;
            break;
        case '/':
            resultado = numero1 / numero2;
            break;
    }

    valorAtual = String(resultado);
    operacao = null;
    valorSalvo = "";
    mostrarNaTela(valorAtual);
}

function limparTudo() {
    valorAtual = "";
    valorSalvo = "";
    operacao = null;
    mostrarNaTela("0");
}