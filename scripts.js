document.querySelector('.button').addEventListener('click', function(e) {
    if (!this.classList.contains('loading')) {
        this.classList.add('loading');
        // adiciona classe para ocultar o texto quando a animação do carrinho começar
        const hideTimer = setTimeout(() => this.classList.add('text-hidden'), 200);
        setTimeout(() => {
            clearTimeout(hideTimer);
            this.classList.remove('loading', 'text-hidden');
        }, 3700);
    }
    e.preventDefault();
});