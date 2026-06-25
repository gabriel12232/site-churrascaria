// ============================================================
// CARRAROS GRILL — script.js
// Churrascaria de dia · Pizzaria à noite
// ============================================================

document.getElementById('ano').textContent = new Date().getFullYear();

/* ---------------- BADGE DE TURNO (header) ---------------- */
const turnoBadge = document.getElementById('turnoBadge');
function atualizarBadgeTurno(){
  const hora = new Date().getHours();
  const ehNoite = hora >= 18 || hora < 6;
  turnoBadge.textContent = ehNoite ? '☾ Aberto agora · Pizzaria' : '☀ Aberto agora · Churrascaria';
}
atualizarBadgeTurno();

/* ---------------- NAV MOBILE ---------------- */
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

navToggle.addEventListener('click', () => {
  const isOpen = navMobile.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------------- CARDÁPIO DA SEMANA (DIA + NOITE) ---------------- */
const cardapio = [
  {
    dia: 'seg', label: 'Seg', full: 'Segunda-feira',
    fechado: true,
  },
  {
    dia: 'ter', label: 'Ter', full: 'Terça-feira',
    dia_feature: 'Costela 8h',
    noite_feature: 'Marguerita',
    dia_tag: 'Destaque da casa',
    noite_tag: 'Clássica da casa',
    itensDia: [
      { nome: 'Costela na brasa 8 horas', desc: 'desfiando no osso, com farofa de banana', preco: 'R$ 78' },
      { nome: 'Picanha na chapa de pedra', desc: 'sal grosso e manteiga de alho', preco: 'R$ 92' },
      { nome: 'Linguiça artesanal da casa', desc: 'defumada, porção para dividir', preco: 'R$ 38' },
      { nome: 'Mandioca na brasa', desc: 'com manteiga de garrafa', preco: 'R$ 24' },
    ],
    itensNoite: [
      { nome: 'Marguerita', desc: 'mussarela de búfala, manjericão fresco', preco: 'R$ 54' },
      { nome: 'Costela desfiada', desc: 'cebola caramelizada e provolone', preco: 'R$ 64' },
      { nome: 'Calabresa artesanal', desc: 'cebola roxa e azeitona preta', preco: 'R$ 56' },
      { nome: 'Pão de alho na lenha', desc: 'manteiga de alho assada no forno', preco: 'R$ 19' },
    ],
  },
  {
    dia: 'qua', label: 'Qua', full: 'Quarta-feira',
    dia_feature: 'Cupim 6h',
    noite_feature: 'Quatro queijos',
    dia_tag: 'Dia do cupim',
    noite_tag: 'Noite dos queijos',
    itensDia: [
      { nome: 'Cupim assado 6 horas', desc: 'na brasa baixa, fatiado na hora', preco: 'R$ 84' },
      { nome: 'Frango na brasa com limão', desc: 'meia peça, tempero de erva-doce', preco: 'R$ 54' },
      { nome: 'Arroz de carreteiro', desc: 'com carne seca desfiada', preco: 'R$ 32' },
      { nome: 'Vinagrete da casa', desc: 'tomate, cebola e pimentão', preco: 'R$ 16' },
    ],
    itensNoite: [
      { nome: 'Quatro queijos', desc: 'mussarela, provolone, gorgonzola e parmesão', preco: 'R$ 62' },
      { nome: 'Frango com catupiry', desc: 'desfiado, milho e orégano fresco', preco: 'R$ 56' },
      { nome: 'Rúcula com tomate seco', desc: 'lascas de parmesão, azeite trufado', preco: 'R$ 58' },
      { nome: 'Bruschetta da casa', desc: 'tomate, manjericão e alho assado', preco: 'R$ 26' },
    ],
  },
  {
    dia: 'qui', label: 'Qui', full: 'Quinta-feira',
    dia_feature: 'Fraldinha',
    noite_feature: 'Calabresa',
    dia_tag: 'Clássico da semana',
    noite_tag: 'Noite da calabresa',
    itensDia: [
      { nome: 'Fraldinha na brasa', desc: 'ponto da casa, fatiada na diagonal', preco: 'R$ 72' },
      { nome: 'Coração de frango', desc: 'espetinho, sal grosso e limão', preco: 'R$ 34' },
      { nome: 'Polenta frita', desc: 'crocante, porção para a mesa', preco: 'R$ 22' },
      { nome: 'Farofa de bacon', desc: 'com cebola caramelizada', preco: 'R$ 18' },
    ],
    itensNoite: [
      { nome: 'Calabresa artesanal', desc: 'cebola roxa, pimentão e azeitona', preco: 'R$ 56' },
      { nome: 'Portuguesa da casa', desc: 'presunto, ovo, cebola e ervilha', preco: 'R$ 60' },
      { nome: 'Pepperoni picante', desc: 'mussarela extra e orégano', preco: 'R$ 58' },
      { nome: 'Polenta frita', desc: 'crocante, porção para a mesa', preco: 'R$ 22' },
    ],
  },
  {
    dia: 'sex', label: 'Sex', full: 'Sexta-feira',
    dia_feature: 'Picanha inteira',
    noite_feature: 'Pizza da casa',
    dia_tag: 'Sexta de picanha',
    noite_tag: 'Sexta de forno cheio',
    itensDia: [
      { nome: 'Picanha inteira na brasa', desc: 'para 2 pessoas, sal grosso', preco: 'R$ 168' },
      { nome: 'Costelinha de porco', desc: 'glaceada com melado e mostarda', preco: 'R$ 58' },
      { nome: 'Pão de alho na brasa', desc: 'manteiga de alho assada', preco: 'R$ 19' },
      { nome: 'Batata rústica', desc: 'com alecrim e flor de sal', preco: 'R$ 26' },
    ],
    itensNoite: [
      { nome: 'Pizza da casa', desc: 'picanha fatiada, catupiry e cebola', preco: 'R$ 68' },
      { nome: 'Marguerita', desc: 'mussarela de búfala, manjericão fresco', preco: 'R$ 54' },
      { nome: 'Quatro queijos', desc: 'mussarela, provolone, gorgonzola e parmesão', preco: 'R$ 62' },
      { nome: 'Doce de chocolate com morango', desc: 'finalizada com leite condensado', preco: 'R$ 48' },
    ],
  },
  {
    dia: 'sab', label: 'Sáb', full: 'Sábado',
    dia_feature: 'Rodízio completo',
    noite_feature: 'Forno a lenha',
    dia_tag: 'Mesa cheia',
    noite_tag: 'Sábado de forno',
    itensDia: [
      { nome: 'Espetinho misto', desc: 'picanha, linguiça e coração de frango', preco: 'R$ 64' },
      { nome: 'Maminha na brasa', desc: 'fatiada, com chimichurri da casa', preco: 'R$ 69' },
      { nome: 'Risoto de costela', desc: 'cremoso, com costela desfiada', preco: 'R$ 56' },
      { nome: 'Buffet de saladas', desc: 'colheita do dia, à vontade', preco: 'R$ 29' },
    ],
    itensNoite: [
      { nome: 'Costela desfiada', desc: 'cebola caramelizada e provolone', preco: 'R$ 64' },
      { nome: 'Calabresa artesanal', desc: 'cebola roxa e azeitona preta', preco: 'R$ 56' },
      { nome: 'Portuguesa da casa', desc: 'presunto, ovo, cebola e ervilha', preco: 'R$ 60' },
      { nome: 'Pudim de leite da casa', desc: 'sobremesa, fatia generosa', preco: 'R$ 16' },
    ],
  },
  {
    dia: 'dom', label: 'Dom', full: 'Domingo',
    dia_feature: 'Almoço em família',
    noite_feature: 'Fechado à noite',
    dia_tag: 'Almoço de domingo',
    somenteAlmoco: true,
    itensDia: [
      { nome: 'Leitão à pururuca', desc: 'fatiado na hora, couro crocante', preco: 'R$ 86' },
      { nome: 'Frango caipira na brasa', desc: 'meia peça, tempero de ervas', preco: 'R$ 58' },
      { nome: 'Arroz com couve mineira', desc: 'refogada com bacon', preco: 'R$ 22' },
      { nome: 'Pudim de leite da casa', desc: 'sobremesa, fatia generosa', preco: 'R$ 16' },
    ],
  },
];

const tabsEl = document.getElementById('menuTabs');
const panelsEl = document.getElementById('menuPanels');
let turnoAtual = 'dia';

function renderPanelContent(diaInfo, turno){
  if (diaInfo.fechado) {
    return `
      <div class="menu-panel-head">
        <div>
          <h3>${diaInfo.full}</h3>
          <span class="panel-day-full">A casa não abre nesse dia</span>
        </div>
      </div>
      <p style="color: var(--osso-dim); font-family: var(--font-body); font-size: 1.05rem; max-width: 480px;">
        Segunda é o dia em que o fogo e o forno descansam. Aproveitamos para escolher os
        melhores cortes e preparar a massa da semana. Te esperamos a partir de terça-feira.
      </p>
    `;
  }

  if (turno === 'noite' && diaInfo.somenteAlmoco) {
    return `
      <div class="menu-panel-head">
        <div>
          <h3>${diaInfo.full}</h3>
          <span class="panel-day-full">À noite, a casa não abre nesse dia</span>
        </div>
      </div>
      <p style="color: var(--osso-dim); font-family: var(--font-body); font-size: 1.05rem; max-width: 480px;">
        Domingo é dia só de almoço em família — o forno de pizza fica de molho.
        A pizzaria volta a abrir na terça-feira à noite.
      </p>
    `;
  }

  const itens = turno === 'noite' ? diaInfo.itensNoite : diaInfo.itensDia;
  const tag = turno === 'noite' ? diaInfo.noite_tag : diaInfo.dia_tag;
  const legendaTurno = turno === 'noite' ? 'Pizzaria · forno a lenha' : 'Cardápio do dia · rodízio também disponível';

  const itemsHtml = itens.map(item => `
    <div class="menu-item">
      <div class="menu-item-info">
        <p class="menu-item-name">${item.nome}</p>
        <p class="menu-item-desc">${item.desc}</p>
      </div>
      <span class="menu-item-price">${item.preco}</span>
    </div>
  `).join('');

  return `
    <div class="menu-panel-head">
      <div>
        <h3>${diaInfo.full}</h3>
        <span class="panel-day-full">${legendaTurno}</span>
      </div>
      <span class="panel-tag">${tag}</span>
    </div>
    <div class="menu-grid">
      ${itemsHtml}
    </div>
  `;
}

cardapio.forEach((diaInfo) => {
  // tab
  const tab = document.createElement('button');
  tab.className = 'menu-tab';
  tab.id = `tab-${diaInfo.dia}`;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', `panel-${diaInfo.dia}`);
  tab.dataset.dia = diaInfo.dia;
  tabsEl.appendChild(tab);
  tab.addEventListener('click', () => activateDay(diaInfo.dia));

  // panel
  const panel = document.createElement('div');
  panel.className = 'menu-panel';
  panel.id = `panel-${diaInfo.dia}`;
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', `tab-${diaInfo.dia}`);
  panelsEl.appendChild(panel);
});

function renderTabLabel(diaInfo, turno){
  const tab = document.getElementById(`tab-${diaInfo.dia}`);
  const feature = diaInfo.fechado
    ? 'Fechado'
    : (turno === 'noite' ? (diaInfo.somenteAlmoco ? 'Só almoço' : diaInfo.noite_feature) : diaInfo.dia_feature);
  tab.innerHTML = `<span class="tab-day">${diaInfo.label}</span><span class="tab-feature">${feature}</span>`;
}

function renderTudo(turno){
  cardapio.forEach(diaInfo => {
    renderTabLabel(diaInfo, turno);
    document.getElementById(`panel-${diaInfo.dia}`).innerHTML = renderPanelContent(diaInfo, turno);
  });
}

function diaAtualIndex(){
  // 0 = domingo, 1 = segunda ... no JS. Nosso array começa em segunda (index 0).
  const jsDay = new Date().getDay(); // 0..6, dom=0
  const map = { 0: 6, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 };
  return map[jsDay];
}

function activateDay(diaKey){
  document.querySelectorAll('.menu-tab').forEach(t => t.setAttribute('aria-selected', 'false'));
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`tab-${diaKey}`).setAttribute('aria-selected', 'true');
  document.getElementById(`panel-${diaKey}`).classList.add('active');
}

renderTudo(turnoAtual);
activateDay(cardapio[diaAtualIndex()].dia);

/* ---------------- SELETOR DE TURNO (DIA / NOITE) ---------------- */
const turnoDiaBtn = document.getElementById('turnoDia');
const turnoNoiteBtn = document.getElementById('turnoNoite');

function setTurno(turno){
  turnoAtual = turno;
  turnoDiaBtn.classList.toggle('active', turno === 'dia');
  turnoNoiteBtn.classList.toggle('active', turno === 'noite');
  turnoDiaBtn.setAttribute('aria-selected', turno === 'dia' ? 'true' : 'false');
  turnoNoiteBtn.setAttribute('aria-selected', turno === 'noite' ? 'true' : 'false');

  const diaAtivoAntes = document.querySelector('.menu-tab[aria-selected="true"]');
  const diaKeyAtivo = diaAtivoAntes ? diaAtivoAntes.dataset.dia : cardapio[diaAtualIndex()].dia;

  renderTudo(turno);
  activateDay(diaKeyAtivo);
}

turnoDiaBtn.addEventListener('click', () => setTurno('dia'));
turnoNoiteBtn.addEventListener('click', () => setTurno('noite'));

// Se for noite ao carregar a página, já abre direto no cardápio de pizza
if (new Date().getHours() >= 18 || new Date().getHours() < 6) {
  setTurno('noite');
}

/* ---------------- CARROSSEL DE AMBIENTE ---------------- */
const slidesData = [
  {
    eyebrow: 'Salão principal',
    title: 'Mesa longa, fogo à vista',
    desc: 'Tábuas de madeira de demolição e luz baixa, com o fogo de chão como ponto central do salão.',
    art: 'salao',
  },
  {
    eyebrow: 'Fogo de chão',
    title: 'A brasa que comanda a cozinha',
    desc: 'Carvão grosso, brasa baixa e constante. É daqui que sai cada corte da semana.',
    art: 'brasa',
  },
  {
    eyebrow: 'Varanda externa',
    title: 'Ar livre, fumaça e conversa',
    desc: 'Mesas externas cobertas, ideal para os dias de calor e para quem chega em grupo.',
    art: 'varanda',
  },
  {
    eyebrow: 'Adega',
    title: 'Vinhos para acompanhar a carne',
    desc: 'Seleção curta e bem escolhida, pensada corte a corte com o sommelier da casa.',
    art: 'adega',
  },
  {
    eyebrow: 'Forno a lenha',
    title: 'A casa muda de roupa à noite',
    desc: 'Quando o fogo de chão se apaga, o forno de pizza esquenta. Massa de fermentação longa, lenha de eucalipto.',
    art: 'forno',
  },
];

function slideArt(type){
  const arts = {
    salao: `
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="320" fill="#2B1F17"/>
        <rect y="220" width="400" height="100" fill="#1A1410"/>
        ${Array.from({length:6}).map((_,i)=>`<rect x="${i*70-10}" y="60" width="6" height="160" fill="#15100D" opacity="0.5"/>`).join('')}
        <rect x="60" y="180" width="280" height="14" fill="#3a281a"/>
        ${Array.from({length:4}).map((_,i)=>`<rect x="${90+i*55}" y="194" width="10" height="40" fill="#241a12"/>`).join('')}
        <circle cx="200" cy="90" r="46" fill="#D94E1F" opacity="0.18"/>
        <circle cx="200" cy="90" r="22" fill="#C9952C" opacity="0.5"/>
      </svg>`,
    brasa: `
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="320" fill="#15100D"/>
        <ellipse cx="200" cy="260" rx="190" ry="60" fill="#1A1410"/>
        ${Array.from({length:14}).map((_,i)=>{
          const x = 60 + i*22 + (i%2)*8;
          const y = 230 + (i%3)*10;
          const colors = ['#D94E1F','#B83B14','#C9952C'];
          return `<ellipse cx="${x}" cy="${y}" rx="16" ry="9" fill="${colors[i%3]}" opacity="0.85"/>`;
        }).join('')}
        <ellipse cx="200" cy="245" rx="170" ry="40" fill="#D94E1F" opacity="0.25"/>
        <line x1="40" y1="190" x2="360" y2="190" stroke="#C9BDAE" stroke-width="4" stroke-linecap="round"/>
      </svg>`,
    varanda: `
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="320" fill="#382819"/>
        <rect y="0" width="400" height="120" fill="#1A1410" opacity="0.4"/>
        ${Array.from({length:5}).map((_,i)=>`<rect x="${i*85}" y="0" width="8" height="320" fill="#1A1410" opacity="0.35"/>`).join('')}
        <rect x="40" y="200" width="320" height="10" fill="#2B1F17"/>
        ${Array.from({length:3}).map((_,i)=>`<circle cx="${110+i*100}" cy="160" r="26" fill="#C9952C" opacity="0.25"/>`).join('')}
      </svg>`,
    adega: `
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="320" fill="#1A1410"/>
        ${Array.from({length:5}).map((_,r)=>
          Array.from({length:8}).map((_,c)=>
            `<circle cx="${40+c*44}" cy="${50+r*48}" r="14" fill="#2B1F17" stroke="#C9952C" stroke-width="1" opacity="0.7"/>`
          ).join('')
        ).join('')}
      </svg>`,
    forno: `
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="320" fill="#15100D"/>
        <circle cx="200" cy="150" r="120" fill="#2B1F17"/>
        <circle cx="200" cy="160" r="86" fill="#1A1410"/>
        <circle cx="200" cy="165" r="60" fill="#D94E1F" opacity="0.35"/>
        <circle cx="200" cy="165" r="34" fill="#C9952C" opacity="0.55"/>
        <ellipse cx="200" cy="250" rx="150" ry="18" fill="#1A1410"/>
        ${Array.from({length:5}).map((_,i)=>`<rect x="${150+i*22}" y="238" width="14" height="6" rx="2" fill="#382819"/>`).join('')}
      </svg>`,
  };
  return arts[type] || '';
}

const trackEl = document.getElementById('carouselTrack');
const dotsEl = document.getElementById('carouselDots');

slidesData.forEach((s, i) => {
  const slide = document.createElement('div');
  slide.className = 'slide';
  slide.innerHTML = `
    <div class="slide-visual">${slideArt(s.art)}</div>
    <div class="slide-caption">
      <span class="slide-eyebrow">${s.eyebrow}</span>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
    </div>
  `;
  trackEl.appendChild(slide);

  const dot = document.createElement('button');
  dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Ir para slide ${i + 1}`);
  dot.addEventListener('click', () => goToSlide(i));
  dotsEl.appendChild(dot);
});

let currentSlide = 0;
const totalSlides = slidesData.length;

function goToSlide(i){
  currentSlide = (i + totalSlides) % totalSlides;
  trackEl.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((d, idx) => {
    d.classList.toggle('active', idx === currentSlide);
  });
}

document.getElementById('carPrev').addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('carNext').addEventListener('click', () => goToSlide(currentSlide + 1));

trackEl.style.transition = 'transform 0.45s ease';

// autoplay leve, pausa ao interagir
let autoplay = setInterval(() => goToSlide(currentSlide + 1), 6000);
const carouselEl = document.getElementById('carousel');
carouselEl.addEventListener('mouseenter', () => clearInterval(autoplay));
carouselEl.addEventListener('mouseleave', () => {
  autoplay = setInterval(() => goToSlide(currentSlide + 1), 6000);
});

// suporte a swipe em touch
let touchStartX = null;
trackEl.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
trackEl.addEventListener('touchend', e => {
  if (touchStartX === null) return;
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 40) {
    goToSlide(currentSlide + (diff < 0 ? 1 : -1));
  }
  touchStartX = null;
});

/* ---------------- EFEITO DE BRASA NO HERO (canvas) ---------------- */
const canvas = document.getElementById('emberCanvas');
const ctx = canvas.getContext('2d');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let particles = [];
let w, h;

function resizeCanvas(){
  const rect = canvas.parentElement.getBoundingClientRect();
  w = canvas.width = rect.width;
  h = canvas.height = rect.height;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function makeParticle(){
  return {
    x: Math.random() * w,
    y: h + Math.random() * 60,
    r: Math.random() * 2.2 + 0.6,
    speed: Math.random() * 0.6 + 0.25,
    drift: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.5 + 0.3,
    flicker: Math.random() * 0.02 + 0.01,
    color: Math.random() > 0.5 ? '217,78,31' : '201,149,44',
  };
}

const PARTICLE_COUNT = 70;
for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(makeParticle());

function animateEmbers(){
  ctx.clearRect(0, 0, w, h);
  particles.forEach(p => {
    p.y -= p.speed;
    p.x += p.drift;
    p.alpha -= p.flicker * 0.3;
    if (p.y < h * 0.05 || p.alpha <= 0) {
      Object.assign(p, makeParticle());
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color}, ${Math.max(p.alpha, 0)})`;
    ctx.fill();
  });
  if (!prefersReducedMotion) requestAnimationFrame(animateEmbers);
}

if (!prefersReducedMotion) {
  animateEmbers();
} else {
  // desenha um frame estático só
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
    ctx.fill();
  });
}