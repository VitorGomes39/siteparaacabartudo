// Datas estimadas (apenas para demonstração)

const recursos = {
    carvao: new Date("2160-01-01T00:00:00"),
    petroleo: new Date("2075-01-01T00:00:00"),
    helio: new Date("2060-01-01T00:00:00"),
    agua: new Date("2100-01-01T00:00:00")
};

function atualizar(id, dataFinal) {

    const agora = new Date();
    let diferenca = dataFinal - agora;

    if (diferenca <= 0) {
        document.getElementById(id).innerHTML = "ESGOTADO";
        return;
    }

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    diferenca %= (1000 * 60 * 60 * 24);

    const horas = Math.floor(diferenca / (1000 * 60 * 60));

    diferenca %= (1000 * 60 * 60);

    const minutos = Math.floor(diferenca / (1000 * 60));

    diferenca %= (1000 * 60);

    const segundos = Math.floor(diferenca / 1000);

    document.getElementById(id).innerHTML = `
        <strong>${dias}</strong> dias<br>
        <strong>${horas}</strong> horas<br>
        <strong>${minutos}</strong> minutos<br>
        <strong>${segundos}</strong> segundos
    `;
}

function atualizarTudo() {
    atualizar("carvao", recursos.carvao);
    atualizar("petroleo", recursos.petroleo);
    atualizar("helio", recursos.helio);
    atualizar("agua", recursos.agua);
}

atualizarTudo();
setInterval(atualizarTudo, 1000);

