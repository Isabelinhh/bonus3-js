/* Missão Oficial:
Desenvolver uma aplicação web hospedada no GitHub Pages que utiliza a lógica de programação para simular a Astrologia Solar.
1. Input: Solicitar a Data de Nascimento do usuário via interface.
2. Lógica: Utilizar blocos condicionais (if/else ou switch) com operadores lógicos para calcular o Signo do Zodíaco correspondente ao intervalo de datas.
3. Output: Exibir dinamicamente na tela o Cavaleiro de Ouro regente daquele signo, com uma breve descrição de seu poder. */

function descobrirCavaleiro() {
    const data = document.getElementById('dataNasc').value;
    const resultado = document.getElementById('resultado');
    if (!data) {
        resultado.innerHTML = '<p style="color:red">Por favor, insira sua data de nascimento.</p>';
        return;
    }
    // Extrai mês e dia corretamente usando Date
    const dataObj = new Date(data);
    const dia = dataObj.getUTCDate();
    const mes = dataObj.getUTCMonth() + 1; // Janeiro = 0
    let signo = '';
    let cavaleiro = '';
    let descricao = '';

    if ((mes === 3 && dia >= 21) || (mes === 4 && dia <= 19)) {
        signo = 'Áries';
        cavaleiro = 'Mu de Áries';
        descricao = 'Mu domina a telecinese, telepatia e a restauração de armaduras.';
    } else if ((mes === 4 && dia >= 20) || (mes === 5 && dia <= 20)) {
        signo = 'Touro';
        cavaleiro = 'Aldebaran de Touro';
        descricao = 'Aldebaran possui força física imensa e o golpe Grande Chifre.';
    } else if ((mes === 5 && dia >= 21) || (mes === 6 && dia <= 20)) {
        signo = 'Gêmeos';
        cavaleiro = 'Saga de Gêmeos';
        descricao = 'Saga manipula ilusões e possui o poderoso Golpe Satã Imperial.';
    } else if ((mes === 6 && dia >= 21) || (mes === 7 && dia <= 22)) {
        signo = 'Câncer';
        cavaleiro = 'Máscara da Morte de Câncer';
        descricao = 'Controla almas e envia inimigos ao Mundo dos Mortos.';
    } else if ((mes === 7 && dia >= 23) || (mes === 8 && dia <= 22)) {
        signo = 'Leão';
        cavaleiro = 'Aiolia de Leão';
        descricao = 'Aiolia domina o Relâmpago de Plasma, com ataques rápidos e poderosos.';
    } else if ((mes === 8 && dia >= 23) || (mes === 9 && dia <= 22)) {
        signo = 'Virgem';
        cavaleiro = 'Shaka de Virgem';
        descricao = 'Shaka é considerado o homem mais próximo de Deus, mestre do Tesouro do Céu.';
    } else if ((mes === 9 && dia >= 23) || (mes === 10 && dia <= 22)) {
        signo = 'Libra';
        cavaleiro = 'Dohko de Libra';
        descricao = 'Dohko é o mestre das armas de Libra e da técnica Cólera dos Cem Dragões.';
    } else if ((mes === 10 && dia >= 23) || (mes === 11 && dia <= 21)) {
        signo = 'Escorpião';
        cavaleiro = 'Milo de Escorpião';
        descricao = 'Milo utiliza a Agulha Escarlate, golpe venenoso e preciso.';
    } else if ((mes === 11 && dia >= 22) || (mes === 12 && dia <= 21)) {
        signo = 'Sagitário';
        cavaleiro = 'Aiolos de Sagitário';
        descricao = 'Aiolos é símbolo de justiça e possui o golpe Flecha da Justiça.';
    } else if ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19)) {
        signo = 'Capricórnio';
        cavaleiro = 'Shura de Capricórnio';
        descricao = 'Shura domina a Excalibur, espada sagrada capaz de cortar qualquer coisa.';
    } else if ((mes === 1 && dia >= 20) || (mes === 2 && dia <= 18)) {
        signo = 'Aquário';
        cavaleiro = 'Camus de Aquário';
        descricao = 'Camus controla o gelo absoluto e executa a Execução Aurora.';
    } else if ((mes === 2 && dia >= 19) || (mes === 3 && dia <= 20)) {
        signo = 'Peixes';
        cavaleiro = 'Afrodite de Peixes';
        descricao = 'Afrodite utiliza rosas mortais e técnicas de veneno.';
    } else {
        resultado.innerHTML = '<p style="color:red">Data inválida.</p>';
        return;
    }

    resultado.innerHTML = `<h2>Signo: ${signo}</h2><h3>${cavaleiro}</h3><p>${descricao}</p>`;
}
