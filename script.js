function toggleMenu() {
    const menu = document.querySelector('.navbar ul');
    menu.classList.toggle('show');
}

/* Contato: "Enviar e-mail" tenta abrir o programa de e-mail (mailto)
   e também copia o endereço, porque muitos computadores não têm
   um programa de e-mail configurado e o clique não faz nada. */
function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(texto);
    }
    return new Promise(function (resolve, reject) {
        const campo = document.createElement('textarea');
        campo.value = texto;
        campo.setAttribute('readonly', '');
        campo.style.position = 'fixed';
        campo.style.opacity = '0';
        document.body.appendChild(campo);
        campo.select();
        try {
            document.execCommand('copy') ? resolve() : reject();
        } catch (erro) {
            reject(erro);
        }
        document.body.removeChild(campo);
    });
}

document.querySelectorAll('.js-copiar-email').forEach(function (botao) {
    botao.addEventListener('click', function () {
        const email = botao.dataset.email;
        const aviso = botao.parentElement.querySelector('.contato-aviso');

        copiarTexto(email).then(function () {
            if (!aviso) return;
            aviso.textContent = 'E-mail copiado: ' + email;
            aviso.classList.add('visivel');
            clearTimeout(aviso._timer);
            aviso._timer = setTimeout(function () {
                aviso.classList.remove('visivel');
            }, 3000);
        }).catch(function () {});
    });
});
