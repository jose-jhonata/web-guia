// Modo noturno: lembra a escolha da pessoa e, na primeira visita,
// segue a preferência de tema do aparelho.
(function () {
    var botao = document.getElementById('tema');
    var salvo = null;

    try {
        salvo = localStorage.getItem('tema');
    } catch (e) {
        salvo = null;
    }

    var escuro = salvo
        ? salvo === 'escuro'
        : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    function aplicar() {
        document.body.classList.toggle('escuro', escuro);
        if (botao) {
            botao.setAttribute('aria-pressed', escuro ? 'true' : 'false');
        }
    }

    aplicar();

    if (botao) {
        botao.addEventListener('click', function () {
            escuro = !escuro;
            aplicar();
            try {
                localStorage.setItem('tema', escuro ? 'escuro' : 'claro');
            } catch (e) {}
        });
    }
})();
