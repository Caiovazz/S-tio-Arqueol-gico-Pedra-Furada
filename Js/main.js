const topo = document.querySelector('.topo');
const botaoMenu = document.querySelector('.menu-botao');
const menuLateral = document.querySelector('.menu-lateral');
const fecharDesktop = document.querySelector('.fechar-menu');
const menuMobile = document.querySelector('.menu-mobile');
const fecharMobile = document.querySelector('.fechar-menu-lateral');

/* Animação imediata de entrada do cabeçalho (sem esperar iframes/scripts externos) */
if (topo && !topo.classList.contains('aparecer')) {
    requestAnimationFrame(() => {
        topo.classList.add('aparecer');
    });
}

/* Ocultar/exibir cabeçalho ao rolar a página */
let ultimoScroll = 0;

window.addEventListener('scroll', () => {
    if (!topo) return;

    const scrollAtual = window.scrollY;
    if (scrollAtual > ultimoScroll && scrollAtual > 10) {
        topo.classList.add('esconder');
    } else {
        topo.classList.remove('esconder');
    }
    ultimoScroll = scrollAtual;
}, { passive: true });

/* Controle dos menus (Desktop e Mobile) */
if (botaoMenu) {
    botaoMenu.addEventListener('click', () => {
        const aberto = menuLateral.classList.toggle('ativo');
        menuMobile.classList.add('ativo');
        botaoMenu.setAttribute('aria-expanded', String(aberto));
    });
}

if (fecharDesktop) {
    fecharDesktop.addEventListener('click', () => {
        menuLateral.classList.remove('ativo');
        botaoMenu.setAttribute('aria-expanded', 'false');
    });
}

if (fecharMobile) {
    fecharMobile.addEventListener('click', () => {
        menuMobile.classList.remove('ativo');
        botaoMenu.setAttribute('aria-expanded', 'false');
    });
}

/* Fecha os menus automaticamente ao clicar em qualquer link de navegação */
document.querySelectorAll('.menu-mobile a, .menu-lateral a').forEach((link) => {
    link.addEventListener('click', () => {
        menuMobile?.classList.remove('ativo');
        menuLateral?.classList.remove('ativo');
        botaoMenu?.setAttribute('aria-expanded', 'false');
    });
});

/* Função para trocar o idioma via Google Translate */
function trocarIdioma(lang) {
    const select = document.querySelector('select.goog-te-combo');
    if (!select) return;
    select.value = lang;
    select.dispatchEvent(new Event('change'));
}

/* ==========================================================================
   Transição entre Páginas (Usa View Transitions nativas sem atraso;
   aplica fallback rápido apenas se o navegador não suportar)
   ========================================================================== */
const suportaViewTransitionNativa =
    'onpagereveal' in window && window.location.protocol.startsWith('http');

window.addEventListener('pageshow', () => {
    document.body.classList.remove('transicao-fallback');
});

if (!suportaViewTransitionNativa) {
    if (sessionStorage.getItem('portalEntrada')) {
        sessionStorage.removeItem('portalEntrada');
        document.body.classList.add('portal-fallback-entrada');
        document.querySelector('main')?.addEventListener('animationend', () => {
            document.body.classList.remove('portal-fallback-entrada');
        }, { once: true });
    }

    document.querySelectorAll('a[href]').forEach((link) => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');
            if (
                !href ||
                href.startsWith('#') ||
                href.startsWith('http') ||
                href.startsWith('mailto:') ||
                href.startsWith('tel:') ||
                link.target === '_blank' ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const destino = new URL(href, window.location.href);
            if (destino.pathname === window.location.pathname) {
                return;
            }

            event.preventDefault();
            sessionStorage.setItem('portalEntrada', '1');
            document.body.classList.add('transicao-fallback');

            setTimeout(() => {
                window.location.href = destino.href;
            }, 180);
        });
    });
}
