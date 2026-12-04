function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    // 1. Valida se os campos foram preenchidos
    if (isNaN(quantidade) || isNaN(de) || isNaN(ate)) {
        alert('Preencha todos os campos antes de sortear!');
        return;
    }

    // 2. Valida se o valor inicial é menor que o final
    if (de >= ate) {
        alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
        return;
    }

    // 3. Evita loop infinito caso a quantidade seja maior que os números disponíveis
    let intervalo = ate - de + 1;
    if (quantidade > intervalo) {
        alert(`Campo "Quantidade" deve ser menor ou igual ao intervalo informado (${intervalo} números disponíveis). Verifique!`);
        return;
    }

    let sorteados = [];
    let numero;

    for (let i = 0; i < quantidade; i++) {
        numero = obterNumeroAleatorio(de, ate);

        while (sorteados.includes(numero)) {
            numero = obterNumeroAleatorio(de, ate);
        }

        sorteados.push(numero);
    }

    let resultado = document.getElementById('resultado');
    // Correção: uso de crases (`) e .join(', ') para espaçamento
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados.join(', ')}</label>`;
    
    habilitarBotaoReiniciar();
}

function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function habilitarBotaoReiniciar() {
    let botao = document.getElementById('btn-reiniciar');
    botao.classList.remove('container__botao-desabilitado');
    botao.classList.add('container__botao');
    botao.removeAttribute('disabled');
}

function desabilitarBotaoReiniciar() {
    let botao = document.getElementById('btn-reiniciar');
    botao.classList.remove('container__botao');
    botao.classList.add('container__botao-desabilitado');
    botao.setAttribute('disabled', true);
}

function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';
    desabilitarBotaoReiniciar();
}
