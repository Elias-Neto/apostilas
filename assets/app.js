// Monta o topo e o menu lateral a partir do conteúdo da página.
const pasta = document.body.dataset.apostila || '';
const base = pasta ? '../' : './';
const topo = document.createElement('header');
topo.className = 'topo';
topo.innerHTML = `
${pasta ? '<button class="btn" id="abrir" aria-expanded="false" aria-label="Menu">☰<span class="longo"> Menu</span></button>' : ''}
<div class="trilha"><a href="${base}index.html">Apostilas</a>${pasta ? '<i>/</i><span class="atual"></span>' : ''}</div>
<div class="opcoes">
<button class="btn" id="opcoes" aria-expanded="false" aria-label="Opções" title="Opções">⋮</button>
<div class="painel-opcoes" hidden>
<span class="cores" role="group" aria-label="Cor da página"><button class="cor" style="--c:#9cccf2" data-cor="#9cccf2" title="Céu" aria-label="Cor Céu"></button><button class="cor" style="--c:#b9a7f5" data-cor="#b9a7f5" title="Lavanda" aria-label="Cor Lavanda"></button><button class="cor" style="--c:#9fdcc0" data-cor="#9fdcc0" title="Menta" aria-label="Cor Menta"></button><button class="cor" style="--c:#f7c2a0" data-cor="#f7c2a0" title="Pêssego" aria-label="Cor Pêssego"></button><button class="cor" style="--c:#f3b0c8" data-cor="#f3b0c8" title="Rosa" aria-label="Cor Rosa"></button><input type="color" id="livre" title="Escolha sua cor" aria-label="Escolha sua cor"></span>
<button class="btn" id="tema"></button>
<button class="btn" id="focar" title="Esconder o topo e o menu (Esc volta)" aria-label="Modo foco">⛶<span class="longo"> Focar</span></button>
<a class="btn" href="https://www.youtube.com/playlist?list=PLEVB8x5bSUw8" target="_blank" rel="noopener" aria-label="Playlist das aulas no YouTube">Aulas ↗</a>
<a class="btn" href="https://elias-neto.github.io/visualg/" target="_blank" rel="noopener">VisualG ↗</a>
</div>
</div>
`;
document.body.prepend(topo);

const titulo = topo.querySelector('.atual');
if (titulo) titulo.textContent = APOSTILAS.find(a => a.pasta === pasta)?.nome ?? '';

const indice = document.querySelector('.indice tbody');
if (indice) APOSTILAS.forEach((a, i) => {
  const url = `${a.pasta}/index.html`, linha = indice.insertRow();
  linha.innerHTML = `<td><span class="num">${String(i + 1).padStart(2, '0')}</span></td><td><a href="${url}">${a.nome}</a></td><td>${a.exercicios}</td><td>Abrir →</td>`;
  linha.onclick = e => { if (!e.target.closest('a')) location.href = url; };
});

const lateral = document.querySelector('nav');
if (lateral) for (const el of document.querySelectorAll('main .hero, main h2[id], main .ex')) {
  const link = document.createElement('a');
  link.href = '#' + el.id;
  if (el.matches('.ex')) {
    const num = el.querySelector('.num'), span = document.createElement('span');
    span.textContent = num.textContent;
    link.className = 'item';
    link.append(span, num.nextSibling.textContent);
  } else {
    link.textContent = el.matches('.hero') ? 'Início' : el.dataset.menu || el.textContent;
    if (el.matches('h2')) link.className = 'grupo';
  }
  lateral.append(link);
}

const raiz=document.documentElement,$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const guardar=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const botaoTema=$('#tema'),seletor=$('#livre');
function tema(t){raiz.dataset.theme=t;botaoTema.innerHTML=t==='dark'?'☀️<span class="longo"> Claro</span>':'🌙<span class="longo"> Escuro</span>';botaoTema.setAttribute('aria-label',t==='dark'?'Usar tema claro':'Usar tema escuro')}
tema(raiz.dataset.theme);
botaoTema.onclick=()=>{const t=raiz.dataset.theme==='dark'?'light':'dark';tema(t);guardar('apostila-tema',t)};
function cor(c){raiz.style.setProperty('--pick',c);seletor.value=c;$$('.cor').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cor===c))}
$$('.cor').forEach(b=>b.onclick=()=>{cor(b.dataset.cor);guardar('apostila-cor',b.dataset.cor)});
seletor.oninput=()=>{cor(seletor.value);guardar('apostila-cor',seletor.value)};
cor(getComputedStyle(raiz).getPropertyValue('--pick').trim());

if($('nav')){
const nav=$('nav'),abrir=$('#abrir');
function menu(aberto){nav.classList.toggle('aberto',aberto);abrir.setAttribute('aria-expanded',aberto);nav.style.top=matchMedia('(max-width:860px)').matches?$('.topo').offsetHeight+'px':''}
abrir.onclick=()=>menu(!nav.classList.contains('aberto'));
nav.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

// marca no menu a parte que está na tela
const alvos=[...nav.querySelectorAll('a')].map(a=>[a,$(a.getAttribute('href'))]);
let atual;
function marcar(){
  let a=alvos[0][0];for(const [link,el] of alvos) if(el.getBoundingClientRect().top<160) a=link;
  if(innerHeight+scrollY>=raiz.scrollHeight-2) a=alvos.at(-1)[0];
  if(a===atual) return;
  atual?.classList.remove('ativo');a.classList.add('ativo');atual=a;
  const r=a.getBoundingClientRect(),n=nav.getBoundingClientRect();
  if(r.top<n.top||r.bottom>n.bottom) nav.scrollTop+=r.top-n.top-n.height/2;
}
addEventListener('scroll',marcar,{passive:true});marcar();

}
// botão de copiar em cada gabarito
$$('details.gab pre').forEach(pre=>{
  const codigo=pre.textContent,caixa=document.createElement('div'),b=document.createElement('button');
  caixa.className='caixa';b.className='btn copiar';b.textContent='Copiar';
  b.onclick=async()=>{try{await navigator.clipboard.writeText(codigo);b.textContent='Copiado!'}catch{b.textContent='Selecione e copie'}setTimeout(()=>b.textContent='Copiar',1500)};
  pre.replaceWith(caixa);caixa.append(pre,b);
});
let fechadas=[];
addEventListener('beforeprint',()=>{fechadas=[...$$('details:not(.gab):not([open])')];fechadas.forEach(d=>d.open=true)});
addEventListener('afterprint',()=>fechadas.forEach(d=>d.open=false));

// modo foco: esconde o topo e o menu lateral, deixando só o conteúdo
const sair = document.createElement('button');
sair.className = 'btn sair-foco';
sair.textContent = '✕';
sair.title = 'Sair do foco (Esc)';
sair.setAttribute('aria-label', 'Sair do foco');
document.body.append(sair);

const painel = document.querySelector('nav');
const fecharTopicos = () => painel?.classList.remove('aberto');
if (painel) {
  const topicos = document.createElement('button');
  topicos.className = 'btn ver-topicos';
  topicos.textContent = '☰ Tópicos';
  document.body.append(topicos);
  topicos.onclick = () => { painel.style.top = ''; painel.classList.toggle('aberto'); };
  // clicar fora da lista fecha
  addEventListener('click', e => {
    if (document.body.classList.contains('foco') && !painel.contains(e.target) && e.target !== topicos) fecharTopicos();
  });
}

const foco = ligado => { fecharTopicos(); document.body.classList.toggle('foco', ligado); };
document.querySelector('#focar').onclick = () => { foco(true); sair.focus({ preventScroll: true }); };
sair.onclick = () => foco(false);
// Esc fecha primeiro os tópicos; com eles fechados, sai do foco
addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !document.body.classList.contains('foco')) return;
  if (painel?.classList.contains('aberto')) fecharTopicos(); else foco(false);
}, true);

// menu de opções: cor, tema, foco, playlist e VisualG
const abrirOpcoes = document.querySelector('#opcoes'), painelOpcoes = document.querySelector('.painel-opcoes');
const opcoes = aberto => { painelOpcoes.hidden = !aberto; abrirOpcoes.setAttribute('aria-expanded', aberto); };
abrirOpcoes.onclick = () => opcoes(painelOpcoes.hidden);
// clicar fora fecha; escolher foco ou playlist também
addEventListener('click', e => { if (!e.target.closest('.opcoes') || e.target.closest('#focar, .painel-opcoes a')) opcoes(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') opcoes(false); });
