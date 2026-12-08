const menu = document.querySelector('.menu');
const destaque = document.querySelector('header');

function atualizarMenu() {
    // true quando a rolagem passa do fim do destaque
    const passouDoDestaque = window.scrollY > destaque.offsetHeight - menu.offsetHeight;
    menu.classList.toggle('rolado', passouDoDestaque);
}

window.addEventListener('scroll', atualizarMenu, { passive: true });
atualizarMenu();   // roda uma vez ao carregar (caso a página abra no meio)