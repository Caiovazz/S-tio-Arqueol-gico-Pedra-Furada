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

    const scrollAtual = Math.max(0, window.scrollY);
    if (scrollAtual <= 15) {
        topo.classList.remove('esconder');
    } else if (scrollAtual > ultimoScroll + 4) {
        topo.classList.add('esconder');
    } else if (scrollAtual < ultimoScroll - 4) {
        topo.classList.remove('esconder');
    }
    ultimoScroll = scrollAtual;
}, { passive: true });

/* Controle dos menus (Desktop e Mobile) */
const fecharMenuDesktop = () => {
    menuLateral?.classList.remove('ativo');
    document.body.classList.remove('menu-desktop-aberto');
    botaoMenu?.setAttribute('aria-expanded', 'false');
};

if (botaoMenu) {
    botaoMenu.addEventListener('click', () => {
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        if (isMobile && menuMobile) {
            const abertoMobile = menuMobile.classList.toggle('ativo');
            fecharMenuDesktop();
            botaoMenu.setAttribute('aria-expanded', String(abertoMobile));
        } else if (menuLateral) {
            const abertoDesktop = menuLateral.classList.toggle('ativo');
            document.body.classList.toggle('menu-desktop-aberto', abertoDesktop);
            menuMobile?.classList.remove('ativo');
            botaoMenu.setAttribute('aria-expanded', String(abertoDesktop));
        }
    });
}

if (fecharDesktop) {
    fecharDesktop.addEventListener('click', fecharMenuDesktop);
}

/* Fecha o menu lateral desktop ao clicar fora dele (no backdrop) ou pressionar Esc */
document.addEventListener('click', (event) => {
    if (
        document.body.classList.contains('menu-desktop-aberto') &&
        menuLateral &&
        !menuLateral.contains(event.target) &&
        botaoMenu &&
        !botaoMenu.contains(event.target)
    ) {
        fecharMenuDesktop();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (document.body.classList.contains('menu-desktop-aberto')) {
            fecharMenuDesktop();
        }
        if (menuMobile?.classList.contains('ativo')) {
            menuMobile.classList.remove('ativo');
            botaoMenu?.setAttribute('aria-expanded', 'false');
        }
    }
});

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
        fecharMenuDesktop();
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
   Comparador Interativo Antes e Depois (Pinturas Rupestres)
   ========================================================================== */
document.querySelectorAll('.comparador-bloco').forEach((bloco) => {
    const palco = bloco.querySelector('.comparador-palco');
    const range = bloco.querySelector('.comparador-range');
    const botoes = bloco.querySelectorAll('.comparador-btn');
    if (!palco || !range) return;

    let animacaoId = null;

    const aplicarPosicao = (valor) => {
        const v = Math.max(0, Math.min(100, Number(valor)));
        palco.style.setProperty('--posicao', `${v}%`);
        range.value = String(Math.round(v));

        botoes.forEach((btn) => {
            btn.classList.toggle('ativo', Number(btn.dataset.pos) === Math.round(v));
        });
    };

    range.addEventListener('input', () => {
        if (animacaoId) {
            cancelAnimationFrame(animacaoId);
            animacaoId = null;
        }
        aplicarPosicao(range.value);
    });

    botoes.forEach((btn) => {
        btn.addEventListener('click', () => {
            const alvo = Number(btn.dataset.pos);
            const inicio = Number(range.value);
            const duracao = 380;
            const t0 = performance.now();

            if (animacaoId) cancelAnimationFrame(animacaoId);

            const animar = (agora) => {
                const progresso = Math.min(1, (agora - t0) / duracao);
                const ease = 1 - Math.pow(1 - progresso, 3);
                aplicarPosicao(inicio + (alvo - inicio) * ease);

                if (progresso < 1) {
                    animacaoId = requestAnimationFrame(animar);
                } else {
                    animacaoId = null;
                }
            };

            animacaoId = requestAnimationFrame(animar);
        });
    });
});

/* ==========================================================================
   Modal Lightbox para Ampliar Registros da Galeria de Vandalismo
   ========================================================================== */
const modalLightbox = document.getElementById('lightbox-vandalismo');

if (modalLightbox) {
    const imgLightbox = modalLightbox.querySelector('.lightbox-img');
    const legendaLightbox = modalLightbox.querySelector('.lightbox-legenda');
    const btnFecharLightbox = modalLightbox.querySelector('.lightbox-fechar');

    const fecharLightbox = () => {
        modalLightbox.hidden = true;
        imgLightbox.src = '';
        document.body.style.overflow = '';
    };

    document.querySelectorAll('.vandalismo-ampliar, .megafauna-ampliar, .raridade-ampliar').forEach((gatilho) => {
        gatilho.addEventListener('click', () => {
            if (gatilho.classList.contains('mega-foto-pendente')) return;

            const imgInterna = gatilho.querySelector('img');
            const src = (imgInterna && imgInterna.currentSrc) || gatilho.dataset.full;
            const legenda = gatilho.dataset.caption || '';

            imgLightbox.src = src;
            imgLightbox.alt = imgInterna ? imgInterna.alt : legenda;
            legendaLightbox.textContent = legenda;
            modalLightbox.hidden = false;
            document.body.style.overflow = 'hidden';
            btnFecharLightbox?.focus();
        });
    });

    btnFecharLightbox?.addEventListener('click', fecharLightbox);

    modalLightbox.addEventListener('click', (event) => {
        if (event.target === modalLightbox) {
            fecharLightbox();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modalLightbox.hidden) {
            fecharLightbox();
        }
    });
}

/* ==========================================================================
   Resolução Automática de Extensões para Imagens da Megafauna (Preguiça 1..3)
   ========================================================================== */
document.querySelectorAll('img.img-auto-ext[data-base]').forEach((img) => {
    const base = img.dataset.base;
    const baseSemCedilha = base.replace(/ç/g, 'c').replace(/Ç/g, 'C');
    const extensoes = ['jpg', 'jpeg', 'webp', 'png', 'avif', 'JPG', 'PNG'];
    const tentativas = [];

    [base, baseSemCedilha].forEach((nome) => {
        extensoes.forEach((ext) => {
            const candidato = `${nome}.${ext}`;
            if (!tentativas.includes(candidato)) tentativas.push(candidato);
        });
    });

    let indice = 1;

    img.addEventListener('error', () => {
        if (indice < tentativas.length) {
            const proximo = tentativas[indice++];
            img.src = proximo;
            const botaoPai = img.closest('.megafauna-ampliar');
            if (botaoPai) botaoPai.dataset.full = proximo;
        } else {
            const botaoPai = img.closest('.megafauna-ampliar');
            if (botaoPai && !botaoPai.classList.contains('mega-foto-pendente')) {
                botaoPai.classList.add('mega-foto-pendente');
                const aviso = document.createElement('span');
                aviso.className = 'mega-aviso-pendente';
                aviso.textContent = `Adicione "${base}" na pasta Midia`;
                botaoPai.appendChild(aviso);
            }
        }
    });
});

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
