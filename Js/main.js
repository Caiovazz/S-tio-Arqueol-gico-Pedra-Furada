const topo = document.querySelector('.topo');
const botaoMenu = document.querySelector('.menu-botao');
const menuLateral = document.querySelector('.menu-lateral');
const fecharDesktop = document.querySelector('.fechar-menu');
const menuMobile = document.querySelector('.menu-mobile');
const fecharMobile = document.querySelector('.fechar-menu-lateral');

/* Animação de entrada do cabeçalho */
window.addEventListener('load', () => {
    if (topo) {
        topo.classList.add('aparecer');
    }
});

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
});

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

/* Função para trocar o idioma via Google Translate */
function trocarIdioma(lang) {
    const select = document.querySelector('select.goog-te-combo');
    if (!select) return;
    select.value = lang;
    select.dispatchEvent(new Event('change'));
}

/* ==========================================================================
   Transição Atmosférica entre Páginas (Dia <-> Noite)
   ========================================================================== */
const camadaTransicao = document.querySelector('.transicao-pagina');

if (camadaTransicao) {
    const temaSalvo = sessionStorage.getItem('transicaoTema');

    if (temaSalvo || camadaTransicao.classList.contains('ativa')) {
        if (temaSalvo) {
            camadaTransicao.classList.remove('transicao-dia', 'transicao-noite');
            camadaTransicao.classList.add(temaSalvo === 'noite' ? 'transicao-noite' : 'transicao-dia', 'ativa');
            sessionStorage.removeItem('transicaoTema');
        }
        document.body.classList.add('entrando-pagina');
    }

    /* Revela a nova página com deslize suave ao carregar */
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            camadaTransicao.classList.remove('ativa');
            document.body.classList.remove('entrando-pagina');
        });
    });

    /* Garante que o botão Voltar do navegador não deixe a tela travada */
    window.addEventListener('pageshow', () => {
        camadaTransicao.classList.remove('ativa');
        document.body.classList.remove('saindo-pagina', 'entrando-pagina');
    });

    /* Intercepta links internos entre páginas HTML */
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

            const indoParaParque = destino.pathname.toLowerCase().includes('parque.html');
            const tema = indoParaParque ? 'noite' : 'dia';

            sessionStorage.setItem('transicaoTema', tema);
            camadaTransicao.classList.remove('transicao-dia', 'transicao-noite');
            camadaTransicao.classList.add(indoParaParque ? 'transicao-noite' : 'transicao-dia');

            /* Força o reflow para animar o movimento do degradê e do conteúdo */
            void camadaTransicao.offsetWidth;
            document.body.classList.add('saindo-pagina');
            camadaTransicao.classList.add('ativa');

            setTimeout(() => {
                window.location.href = destino.href;
            }, 460);
        });
    });
}
