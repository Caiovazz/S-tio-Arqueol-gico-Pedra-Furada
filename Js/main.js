/*Sumir ao rolar*/
let ultimoScroll = 0;

window.addEventListener('scroll', () => {
  const scrollAtual = window.scrollY;

    if (scrollAtual > ultimoScroll && scrollAtual > 10) {
      topo.classList.add('esconder');
    } else {
      topo.classList.remove('esconder');
    }
    ultimoScroll = scrollAtual;
});

/*Animação de entrada*/
const topo = document.querySelector('.topo');
  window.addEventListener('load', () => {
    topo.classList.add('aparecer');
  });

  /*Menu Lateral*/
    const botao = document.querySelector('.menu-botao');
    const fechar = document.querySelector('.fechar-menu');
    const menu = document.querySelector('.menu-lateral');

    botao.addEventListener('click', () => {
      menu.classList.toggle('ativo');

    });

    fechar.addEventListener('click', () => {
      menu.classList.remove('ativo');
    });


/*Função para trocar o idioma*/
function trocarIdioma(lang) {
  const select = document.querySelector('select.goog-te-combo');
  if (!select) return;
  select.value = lang;
  select.dispatchEvent(new Event('change'));
}

/* menu mobile */
const botao_mobile = document.querySelector('.menu-botao')
const menu_mobile = document.querySelector('.menu-mobile')
const fechar_mobile = document.querySelector('.icon-fechar-lateral')

botao_mobile.addEventListener('click', ()=> {
    menu_mobile.classList.add('ativo');
});

fechar_mobile.addEventListener('click', ()=> {
    menu_mobile.classList.remove('ativo');

});