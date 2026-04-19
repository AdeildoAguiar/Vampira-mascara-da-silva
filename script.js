/* ═══════════════════════════════════════════════════════════
   VAMPIRO: A MÁSCARA — Criador de Ficha
   script.js
   ═══════════════════════════════════════════════════════════ */


/* ─────────────────────────────────────────
   DADOS DO JOGO
───────────────────────────────────────── */

const CLANS = {
  assamita: {
    name: "Assamita", nick: "Assassinos", icon: "🗡️",
    seita: "Independente / Camarilla",
    disc: ["Rapidez", "Ofuscação", "Quietus"],
    weakness: "Maldição do sangue Tremere: consumir o sangue de outro vampiro causa dano letal automático. Diablerie resulta em dano agravado.",
    attrFocus: "Físico (primário)",
    bestFor: "Assassinos, caçadores, personagens de ação furtiva"
  },
  brujah: {
    name: "Brujah", nick: "Ralé", icon: "✊",
    seita: "Camarilla (jovens tendem ao Sabá)",
    disc: ["Rapidez", "Potência", "Presença"],
    weakness: "Dificuldades de frenesi são sempre 2 acima do normal. Nunca pode gastar Força de Vontade para EVITAR o frenesi.",
    attrFocus: "Físico (primário)",
    bestFor: "Guerreiros, rebeldes, personagens passionais"
  },
  gangrel: {
    name: "Gangrel", nick: "Forasteiros", icon: "🐺",
    seita: "Camarilla (com ressalvas)",
    disc: ["Animalismo", "Fortitude", "Metamorfose"],
    weakness: "A cada frenesi, adquire uma característica animal permanente (física ou comportamental).",
    attrFocus: "Físico (primário)",
    bestFor: "Solitários, sobreviventes, personagens ligados à natureza"
  },
  giovanni: {
    name: "Giovanni", nick: "Necromantes", icon: "💀",
    seita: "Independente",
    disc: ["Dominação", "Necromancia", "Potência"],
    weakness: "O Beijo causa o dobro de dano em mortais — vítimas podem morrer de dor antes de serem totalmente drenadas.",
    attrFocus: "Social ou Mental",
    bestFor: "Manipuladores, necromantes, personagens de intriga"
  },
  lasombra: {
    name: "Lasombra", nick: "Guardiões", icon: "🌑",
    seita: "Sabá",
    disc: ["Dominação", "Tenebrosidade", "Potência"],
    weakness: "Não têm reflexo em nenhuma superfície: espelhos, água, vidro. Também não aparecem em fotos ou câmeras.",
    attrFocus: "Mental ou Social",
    bestFor: "Líderes sombrios, manipuladores, fanáticos religiosos"
  },
  malkaviano: {
    name: "Malkaviano", nick: "Lunáticos", icon: "🌀",
    seita: "Camarilla",
    disc: ["Auspícios", "Demência", "Ofuscação"],
    weakness: "Todos sofrem de uma perturbação mental permanente e incurável. Pode ser usada criativamente na interpretação.",
    attrFocus: "Mental",
    bestFor: "Jogadores experientes em roleplay, personagens únicos e imprevisíveis"
  },
  nosferatu: {
    name: "Nosferatu", nick: "Ratos de Esgoto", icon: "🦇",
    seita: "Camarilla",
    disc: ["Animalismo", "Ofuscação", "Potência"],
    weakness: "Aparência permanentemente 0, nunca pode ser melhorada. Incapazes de se misturar socialmente sem Ofuscação.",
    attrFocus: "Físico e Mental",
    bestFor: "Espiões, coletores de informação, personagens das sombras"
  },
  ravnos: {
    name: "Ravnos", nick: "Enganadores", icon: "🎭",
    seita: "Independente",
    disc: ["Animalismo", "Fortitude", "Quimerismo"],
    weakness: "Escravo de um vício específico (mentira, roubo, crueldade). Deve ceder à tentação a não ser que passe em teste de Autocontrole.",
    attrFocus: "Físico e Social",
    bestFor: "Trapaceiros, nômades, personagens caóticos"
  },
  setitas: {
    name: "Seg. de Set", nick: "Setitas / Serpentes", icon: "🐍",
    seita: "Independente",
    disc: ["Ofuscação", "Presença", "Serpentis"],
    weakness: "Reagem negativamente à luz intensa: +2 níveis de dano pela exposição (além dos danos normais solares).",
    attrFocus: "Mental e Social",
    bestFor: "Manipuladores, cultistas, personagens sedutores e misteriosos"
  },
  toreador: {
    name: "Toreador", nick: "Degenerados", icon: "🌹",
    seita: "Camarilla",
    disc: ["Auspícios", "Rapidez", "Presença"],
    weakness: "Ao ver algo extraordinariamente belo, pode ficar encantado e incapaz de agir (teste de Autocontrole, dificuldade 6).",
    attrFocus: "Social (primário)",
    bestFor: "Socialites, artistas, personagens de influência política"
  },
  tremere: {
    name: "Tremere", nick: "Feiticeiros", icon: "🔮",
    seita: "Camarilla",
    disc: ["Auspícios", "Dominação", "Taumaturgia"],
    weakness: "Laço de sangue se forma com apenas 2 doses (em vez de 3). Todos os novatos bebem do sangue dos anciões do Clã.",
    attrFocus: "Mental (primário)",
    bestFor: "Magos, estrategistas, personagens de poder arcano"
  },
  tzimisce: {
    name: "Tzimisce", nick: "Demônios", icon: "🩸",
    seita: "Sabá",
    disc: ["Animalismo", "Auspícios", "Vicissitude"],
    weakness: "Deve descansar próximo a pelo menos dois punhados de sua terra natal. Cada noite sem isso reduz seus dados pela metade.",
    attrFocus: "Físico ou Mental extremo",
    bestFor: "Horror corporal, vilões, personagens alienígenas à humanidade"
  },
  ventrue: {
    name: "Ventrue", nick: "Sangue Azul", icon: "👑",
    seita: "Camarilla",
    disc: ["Dominação", "Fortitude", "Presença"],
    weakness: "Só pode se alimentar de um tipo específico de sangue mortal (decidido na criação). Qualquer outro tipo é regurgitado.",
    attrFocus: "Social e Mental",
    bestFor: "Líderes, aristocratas, personagens políticos e de alta sociedade"
  }
};

const DISCIPLINES = {
  "Animalismo":    "Controle sobrenatural de animais e a Besta interior",
  "Auspícios":     "Percepção extra-sensorial, visões e premonições",
  "Demência":      "Inflinge loucura e confusão em outras mentes",
  "Dominação":     "Controle mental pelo olhar — ordens irresistíveis",
  "Fortitude":     "Resistência sobrenatural, inclusive a fogo e luz solar",
  "Metamorfose":   "Transformação de forma — garras, névoa, forma animal",
  "Necromancia":   "Invocar e controlar os mortos e o mundo espiritual",
  "Ofuscação":     "Invisibilidade e camuflagem sobrenatural",
  "Potência":      "Força física sobrenatural",
  "Presença":      "Atrair, fascinar e controlar multidões emocionalmente",
  "Quietus":       "Arte do assassinato — manipulação do próprio sangue",
  "Quimerismo":    "Criar ilusões e alucinações convincentes",
  "Rapidez":       "Velocidade e reflexos sobrenaturais",
  "Serpentis":     "Poderes reptilianos — língua, escamas, fascínio",
  "Taumaturgia":   "Feitiçaria do sangue — poder arcano e versátil",
  "Tenebrosidade": "Controle sobrenatural das sombras e escuridão",
  "Vicissitude":   "Moldar carne e osso — transformação de corpos"
};

const BACKGROUNDS = [
  "Aliados", "Contatos", "Domínio", "Fama", "Geração",
  "Identidade Alternativa", "Influência", "Lacaios", "Mentor",
  "Rebanho", "Recursos", "Status"
];

const ATTRS_PHYSICAL = ["Força", "Destreza", "Vigor"];
const ATTRS_SOCIAL   = ["Carisma", "Manipulação", "Aparência"];
const ATTRS_MENTAL   = ["Percepção", "Inteligência", "Raciocínio"];

const SKILLS_TALENTS = [
  "Alerteza", "Atletismo", "Briga", "Empatia", "Esquiva",
  "Expressão", "Intimidação", "Lábia", "Liderança", "Subterfúgio"
];
const SKILLS_PERICIAS = [
  "Animais", "Armas Brancas", "Armas de Fogo", "Condução", "Etiqueta",
  "Furtividade", "Meditação", "Performance", "Segurança", "Sobrevivência", "Tecnologia"
];
const SKILLS_KNOWLEDGE = [
  "Acadêmicos", "Burocracia", "Ciência", "Direito", "Finanças",
  "Investigação", "Linguística", "Medicina", "Ocultismo",
  "Política", "Tecnologia da Informação"
];

const VIRTUES = [
  { id: "consciencia",  name: "Consciência",  desc: "Sua capacidade de reconhecer o bem e o mal. Base da Humanidade." },
  { id: "autocontrole", name: "Autocontrole", desc: "Resistência ao frenesi. Quanto maior, mais fácil controlar a Besta." },
  { id: "coragem",      name: "Coragem",      desc: "Base da Força de Vontade. Resistência ao medo e ao pânico." }
];

const ATTR_PRIORITY_PTS  = [7, 5, 3];
const SKILL_PRIORITY_PTS = [13, 9, 5];

const GEN_BLOOD_MAP = { 13: 10, 12: 11, 11: 12, 10: 13, 9: 14 };


/* ─────────────────────────────────────────
   ESTADO GLOBAL
───────────────────────────────────────── */

const state = {
  currentStep:   1,
  clan:          null,
  attrs:         {},
  skills:        {},
  attrPriority:  [],
  skillPriority: [],
  disciplines:   {},
  backgrounds:   {},
  virtues:       { consciencia: 1, autocontrole: 1, coragem: 1 },
  bonusSpent:    0
};

// Valores iniciais
[...ATTRS_PHYSICAL, ...ATTRS_SOCIAL, ...ATTRS_MENTAL].forEach(a => (state.attrs[a]  = 1));
[...SKILLS_TALENTS, ...SKILLS_PERICIAS, ...SKILLS_KNOWLEDGE].forEach(s => (state.skills[s] = 0));
Object.keys(DISCIPLINES).forEach(d => (state.disciplines[d] = 0));


/* ─────────────────────────────────────────
   NAVEGAÇÃO
───────────────────────────────────────── */

function goStep(n) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.step-btn').forEach(b => b.classList.remove('active'));

  document.getElementById('step'    + n).classList.add('active');
  document.getElementById('stepBtn' + n).classList.add('active');

  state.currentStep = n;
  document.getElementById('progressFill').style.width = (n / 6 * 100) + '%';

  if (n === 5) updateDerived();
  if (n === 6) renderFichaFinal();
  window.scrollTo(0, 0);
}


/* ─────────────────────────────────────────
   CLÃS
───────────────────────────────────────── */

function renderClans() {
  const grid = document.getElementById('clanGrid');
  grid.innerHTML = Object.entries(CLANS).map(([id, c]) => `
    <div class="clan-card ${state.clan === id ? 'selected' : ''}" onclick="selectClan('${id}')" id="clan-${id}">
      <span class="clan-icon">${c.icon}</span>
      <div class="clan-name">${c.name}</div>
      <div class="clan-nick">${c.nick}</div>
    </div>
  `).join('');
}

function selectClan(id) {
  state.clan = id;

  document.querySelectorAll('.clan-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('clan-' + id).classList.add('selected');

  const c = CLANS[id];
  const detail = document.getElementById('clanDetail');
  detail.className = 'clan-detail show';
  detail.innerHTML = `
    <h3>${c.icon} ${c.name} — ${c.nick}</h3>
    <div class="clan-detail-row">
      <div class="clan-tag"><strong>Seita</strong><span>${c.seita}</span></div>
      <div class="clan-tag"><strong>Foco de Atributo</strong><span>${c.attrFocus}</span></div>
    </div>
    <div class="clan-tag"><strong>Disciplinas do Clã</strong><span>${c.disc.join(' · ')}</span></div>
    <div class="clan-tag" style="margin-top:0.5rem"><strong>Bom para</strong><span>${c.bestFor}</span></div>
    <div class="weakness-box"><strong>⚠ Fraqueza do Clã</strong>${c.weakness}</div>
  `;

  updateSidebar();
  renderDiscGrid();
}


/* ─────────────────────────────────────────
   PRIORIDADE (atributos / habilidades)
───────────────────────────────────────── */

function setPriority(type, group, el) {
  const arr    = type === 'attr' ? state.attrPriority  : state.skillPriority;
  const prefix = type === 'attr' ? 'ap' : 'sp';
  const pts    = type === 'attr' ? ATTR_PRIORITY_PTS   : SKILL_PRIORITY_PTS;

  const idx = arr.indexOf(group);
  if (idx >= 0) {
    arr.splice(idx, 1);
  } else if (arr.length < 3) {
    arr.push(group);
  }

  if (arr.length === 3) {
    arr.forEach((g, i) => {
      const box    = document.getElementById(prefix + '-' + g);
      const ptsEl  = document.getElementById(prefix + '-pts-' + g);
      if (box)   box.className   = 'priority-box ' + ['selected-primary', 'selected-secondary', 'selected-tertiary'][i];
      if (ptsEl) ptsEl.textContent = '+' + pts[i] + ' pts';
    });
  }

  renderAttrOrSkillInfo(type);
}


/* ─────────────────────────────────────────
   ATRIBUTOS
───────────────────────────────────────── */

function renderAttrGroup(containerId, attrs) {
  const el = document.getElementById(containerId);
  el.innerHTML = attrs.map(a => {
    const val        = state.attrs[a];
    const isNosferatu = (a === 'Aparência' && state.clan === 'nosferatu');
    const nosLabel   = isNosferatu ? ' <span style="color:var(--blood-light);font-size:0.7rem;">(sempre 0)</span>' : '';
    const nosStyle   = isNosferatu ? 'opacity:0.3;cursor:default;' : '';
    const nosClick   = isNosferatu ? '' : `setDot('${a}',${'{i}'})`;

    return `<div class="attr-row">
      <span class="attr-label">${a}${nosLabel}</span>
      <div class="dots" id="dots-${a}">
        ${[1, 2, 3, 4, 5].map(i => `
          <div
            class="dot ${val >= i ? 'filled' : ''}"
            onclick="${isNosferatu ? '' : `setDot('${a}',${i})`}"
            style="${nosStyle}"
          ></div>
        `).join('')}
      </div>
      ${a === 'Força'        ? '<span class="attr-note">combate</span>'     : ''}
      ${a === 'Inteligência' ? '<span class="attr-note">raciocínio</span>'  : ''}
    </div>`;
  }).join('');
}

function setDot(attr, val) {
  state.attrs[attr] = (state.attrs[attr] === val) ? Math.max(1, val - 1) : val;

  const isPhys = ATTRS_PHYSICAL.includes(attr);
  const isSoc  = ATTRS_SOCIAL.includes(attr);
  const groupId   = isPhys ? 'attrs-physical' : isSoc ? 'attrs-social' : 'attrs-mental';
  const groupArr  = isPhys ? ATTRS_PHYSICAL    : isSoc ? ATTRS_SOCIAL   : ATTRS_MENTAL;

  renderAttrGroup(groupId, groupArr);
  renderAttrOrSkillInfo('attr');
  renderBonusAttrs();
}

function renderAttrOrSkillInfo(type) {
  if (type === 'attr') {
    const pPts = ATTRS_PHYSICAL.reduce((s, a) => s + state.attrs[a] - 1, 0);
    const sPts = ATTRS_SOCIAL.reduce((s, a)   => s + state.attrs[a] - 1, 0);
    const mPts = ATTRS_MENTAL.reduce((s, a)   => s + state.attrs[a] - 1, 0);
    document.getElementById('phys-info').textContent = `pontos extras gastos: ${pPts}`;
    document.getElementById('soc-info').textContent  = `pontos extras gastos: ${sPts}`;
    document.getElementById('ment-info').textContent = `pontos extras gastos: ${mPts}`;
  }
}

function initAttrRender() {
  renderAttrGroup('attrs-physical', ATTRS_PHYSICAL);
  renderAttrGroup('attrs-social',   ATTRS_SOCIAL);
  renderAttrGroup('attrs-mental',   ATTRS_MENTAL);
}


/* ─────────────────────────────────────────
   HABILIDADES
───────────────────────────────────────── */

function renderSkillGroup(containerId, skills) {
  const el = document.getElementById(containerId);
  el.innerHTML = skills.map(s => {
    const val = state.skills[s];
    return `<div class="attr-row">
      <span class="attr-label">${s}</span>
      <div class="dots">
        ${[1, 2, 3, 4, 5].map(i => `
          <div class="dot ${val >= i ? 'filled' : ''}" onclick="setSkillDot('${s}',${i})"></div>
        `).join('')}
      </div>
    </div>`;
  }).join('');
}

function setSkillDot(skill, val) {
  state.skills[skill] = (state.skills[skill] === val) ? Math.max(0, val - 1) : val;

  const isTalent  = SKILLS_TALENTS.includes(skill);
  const isPericias = SKILLS_PERICIAS.includes(skill);
  const groupId   = isTalent ? 'skills-talents' : isPericias ? 'skills-pericias' : 'skills-knowledge';
  const groupArr  = isTalent ? SKILLS_TALENTS   : isPericias ? SKILLS_PERICIAS   : SKILLS_KNOWLEDGE;

  renderSkillGroup(groupId, groupArr);
  updateSkillInfo();
  renderBonusSkills();
}

function updateSkillInfo() {
  const t = SKILLS_TALENTS.reduce(  (s, k) => s + state.skills[k], 0);
  const p = SKILLS_PERICIAS.reduce( (s, k) => s + state.skills[k], 0);
  const k = SKILLS_KNOWLEDGE.reduce((s, k) => s + state.skills[k], 0);
  document.getElementById('tal-info').textContent = `pontos gastos: ${t}`;
  document.getElementById('per-info').textContent = `pontos gastos: ${p}`;
  document.getElementById('kno-info').textContent = `pontos gastos: ${k}`;
}

function initSkillRender() {
  renderSkillGroup('skills-talents',  SKILLS_TALENTS);
  renderSkillGroup('skills-pericias', SKILLS_PERICIAS);
  renderSkillGroup('skills-knowledge', SKILLS_KNOWLEDGE);
}


/* ─────────────────────────────────────────
   DISCIPLINAS
───────────────────────────────────────── */

function renderDiscGrid() {
  const clan      = state.clan ? CLANS[state.clan] : null;
  const clanDiscs = clan ? clan.disc : [];
  const allDiscs  = [...new Set([...clanDiscs, ...Object.keys(DISCIPLINES)])];
  const grid      = document.getElementById('discGrid');

  grid.innerHTML = allDiscs.map(d => {
    const isClan = clanDiscs.includes(d);
    const val    = state.disciplines[d] || 0;
    return `<div class="disc-item ${isClan ? 'clan-disc' : ''}">
      <div class="disc-item-top">
        <span class="disc-name">${d}</span>
        ${isClan ? '<span class="disc-clan-badge">Clã</span>' : ''}
      </div>
      <div class="disc-desc">${DISCIPLINES[d]}</div>
      <div class="dots" style="margin-top:0.5rem">
        ${[1, 2, 3].map(i => `
          <div class="dot ${val >= i ? 'filled' : ''}" onclick="setDisc('${d}',${i})"></div>
        `).join('')}
      </div>
    </div>`;
  }).join('');
}

function setDisc(disc, val) {
  state.disciplines[disc] = (state.disciplines[disc] === val) ? Math.max(0, val - 1) : val;
  renderDiscGrid();
}


/* ─────────────────────────────────────────
   ANTECEDENTES
───────────────────────────────────────── */

function renderBackgrounds() {
  const list = document.getElementById('bgList');
  list.innerHTML = BACKGROUNDS.map(bg => {
    const val = state.backgrounds[bg] || 0;
    return `<div class="bg-item">
      <span style="width:130px;font-size:0.9rem;color:var(--parchment-dark);flex-shrink:0;">${bg}</span>
      <div class="dots">
        ${[1, 2, 3, 4, 5].map(i => `
          <div class="dot ${val >= i ? 'filled' : ''}" onclick="setBg('${bg}',${i})"></div>
        `).join('')}
      </div>
      <span style="font-size:0.8rem;color:var(--muted);margin-left:0.5rem;width:20px;text-align:right">${val}</span>
    </div>`;
  }).join('');

  const total = Object.values(state.backgrounds).reduce((a, b) => a + b, 0);
  const el    = document.getElementById('bgPtsDisplay');
  el.textContent = 5 - total;
  el.className   = 'points-bar-count ' + (5 - total < 0 ? 'warn' : 5 - total === 0 ? 'ok' : '');
}

function setBg(bg, val) {
  state.backgrounds[bg] = (state.backgrounds[bg] === val) ? Math.max(0, val - 1) : val;
  renderBackgrounds();
}


/* ─────────────────────────────────────────
   VIRTUDES
───────────────────────────────────────── */

function renderVirtues() {
  const list = document.getElementById('virtueList');
  list.innerHTML = VIRTUES.map(v => {
    const val = state.virtues[v.id];
    return `<div class="virtue-item">
      <div class="virtue-top">
        <div>
          <div class="virtue-name">${v.name}</div>
          <div class="virtue-desc">${v.desc}</div>
        </div>
        <div class="dots" style="margin-left:1rem">
          ${[1, 2, 3, 4, 5].map(i => `
            <div class="dot ${val >= i ? 'filled' : ''}" onclick="setVirtue('${v.id}',${i})"></div>
          `).join('')}
        </div>
      </div>
    </div>`;
  }).join('');
}

function setVirtue(id, val) {
  state.virtues[id] = (state.virtues[id] === val) ? Math.max(1, val - 1) : val;
  renderVirtues();
  updateDerived();
}


/* ─────────────────────────────────────────
   VALORES DERIVADOS
───────────────────────────────────────── */

function getDerived() {
  const humanity   = (state.virtues.consciencia  || 1) + (state.virtues.autocontrole || 1);
  const willpower  = state.virtues.coragem || 1;
  const gen        = parseInt(document.getElementById('charGen')?.value || '13');
  const bloodPts   = GEN_BLOOD_MAP[gen] || 10;
  return { humanity, willpower, bloodPts };
}

function updateDerived() {
  const d  = getDerived();
  const el = document.getElementById('derivedStats');
  if (!el) return;

  el.innerHTML = `
    <div class="derived-stat">
      <span class="derived-value">${d.humanity}</span>
      <span class="derived-label">Humanidade</span>
    </div>
    <div class="derived-stat">
      <span class="derived-value">${d.willpower}</span>
      <span class="derived-label">Força de Vontade</span>
    </div>
    <div class="derived-stat">
      <span class="derived-value">${d.bloodPts}</span>
      <span class="derived-label">Pontos de Sangue</span>
    </div>
  `;
}


/* ─────────────────────────────────────────
   ATRIBUTOS / HABILIDADES BÔNUS (passo 5)
───────────────────────────────────────── */

function renderBonusAttrs() {
  const el = document.getElementById('bonus-attrs');
  if (!el) return;

  const allAttrs = [...ATTRS_PHYSICAL, ...ATTRS_SOCIAL, ...ATTRS_MENTAL];
  el.innerHTML = allAttrs.map(a => {
    const val = state.attrs[a];
    return `<div class="attr-row">
      <span class="attr-label">${a}</span>
      <div class="dots">
        ${[1, 2, 3, 4, 5].map(i => `
          <div class="dot ${val >= i ? 'filled' : ''}" onclick="setDot('${a}',${i})"></div>
        `).join('')}
      </div>
    </div>`;
  }).join('');
}

function renderBonusSkills() {
  const el = document.getElementById('bonus-skills');
  if (!el) return;

  const allSkills = [...SKILLS_TALENTS, ...SKILLS_PERICIAS, ...SKILLS_KNOWLEDGE].slice(0, 15);
  el.innerHTML = allSkills.map(s => {
    const val = state.skills[s];
    return `<div class="attr-row">
      <span class="attr-label" style="width:150px">${s}</span>
      <div class="dots">
        ${[1, 2, 3, 4, 5].map(i => `
          <div class="dot ${val >= i ? 'filled' : ''}" onclick="setSkillDot('${s}',${i})"></div>
        `).join('')}
      </div>
    </div>`;
  }).join('');
}


/* ─────────────────────────────────────────
   FICHA FINAL
───────────────────────────────────────── */

function renderFichaFinal() {
  const name     = document.getElementById('charName')?.value || 'Sem nome';
  const player   = document.getElementById('playerName')?.value || '';
  const concept  = document.getElementById('charConcept')?.value || '';
  const nature   = document.getElementById('charNature')?.value || '';
  const behavior = document.getElementById('charBehavior')?.value || '';
  const gen      = document.getElementById('charGen')?.value || '13';
  const clan     = state.clan ? CLANS[state.clan] : null;
  const d        = getDerived();

  const dotsHTML = (val, max = 5) =>
    `<div class="ficha-dots">
      ${Array.from({ length: max }, (_, i) =>
        `<div class="ficha-dot ${i < val ? 'f' : ''}"></div>`
      ).join('')}
    </div>`;

  document.getElementById('fichaFinal').innerHTML = `
    <div class="ficha-sheet">
      <div class="ficha-header">
        <h2>🩸 Vampiro: A Máscara</h2>
        <p>Edição de 20º Aniversário — Ficha de Personagem</p>
      </div>

      <div class="ficha-3col">
        <div class="ficha-section">
          <h3>Identidade</h3>
          <div class="ficha-row"><span>Nome</span><strong>${name}</strong></div>
          <div class="ficha-row"><span>Jogador</span><strong>${player}</strong></div>
          <div class="ficha-row"><span>Clã</span><strong>${clan ? clan.name : '—'}</strong></div>
          <div class="ficha-row"><span>Geração</span><strong>${gen}ª</strong></div>
          <div class="ficha-row"><span>Conceito</span><strong style="font-size:0.8rem">${concept}</strong></div>
          <div class="ficha-row"><span>Natureza</span><strong style="font-size:0.8rem">${nature.split(' — ')[0]}</strong></div>
          <div class="ficha-row"><span>Comportamento</span><strong>${behavior}</strong></div>
        </div>

        <div class="ficha-section">
          <h3>Valores Derivados</h3>
          <div class="ficha-row"><span>Humanidade</span>${dotsHTML(d.humanity)}</div>
          <div class="ficha-row"><span>Força de Vontade</span>${dotsHTML(d.willpower)}</div>
          <div class="ficha-row"><span>Pts. de Sangue</span><strong>${d.bloodPts}</strong></div>
          ${clan ? `
            <div style="margin-top:0.75rem;font-size:0.75rem;color:var(--ink-light);font-style:italic;">
              <strong style="font-family:'Inter',sans-serif;font-size:0.65rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--blood-dark);">
                Disciplinas do Clã
              </strong><br>
              ${clan.disc.join(', ')}
            </div>` : ''}
        </div>

        <div class="ficha-section">
          <h3>Antecedentes</h3>
          ${BACKGROUNDS.map(bg => state.backgrounds[bg] > 0
            ? `<div class="ficha-row"><span>${bg}</span>${dotsHTML(state.backgrounds[bg])}</div>`
            : ''
          ).join('')}
          <h3 style="margin-top:0.75rem">Virtudes</h3>
          ${VIRTUES.map(v =>
            `<div class="ficha-row"><span>${v.name}</span>${dotsHTML(state.virtues[v.id])}</div>`
          ).join('')}
        </div>
      </div>

      <div class="ficha-3col" style="margin-top:1rem">
        <div class="ficha-section">
          <h3>Atributos Físicos</h3>
          ${ATTRS_PHYSICAL.map(a =>
            `<div class="ficha-row"><span>${a}</span>${dotsHTML(state.attrs[a])}</div>`
          ).join('')}
        </div>
        <div class="ficha-section">
          <h3>Atributos Sociais</h3>
          ${ATTRS_SOCIAL.map(a =>
            `<div class="ficha-row"><span>${a}</span>${dotsHTML(state.attrs[a])}</div>`
          ).join('')}
        </div>
        <div class="ficha-section">
          <h3>Atributos Mentais</h3>
          ${ATTRS_MENTAL.map(a =>
            `<div class="ficha-row"><span>${a}</span>${dotsHTML(state.attrs[a])}</div>`
          ).join('')}
        </div>
      </div>

      <div class="ficha-3col" style="margin-top:1rem">
        <div class="ficha-section">
          <h3>Talentos</h3>
          ${SKILLS_TALENTS.filter(s => state.skills[s] > 0).map(s =>
            `<div class="ficha-row"><span>${s}</span>${dotsHTML(state.skills[s])}</div>`
          ).join('')}
          ${SKILLS_TALENTS.filter(s => state.skills[s] === 0).slice(0, 3).map(s =>
            `<div class="ficha-row" style="opacity:0.3"><span>${s}</span>${dotsHTML(0)}</div>`
          ).join('')}
        </div>
        <div class="ficha-section">
          <h3>Perícias</h3>
          ${SKILLS_PERICIAS.filter(s => state.skills[s] > 0).map(s =>
            `<div class="ficha-row"><span>${s}</span>${dotsHTML(state.skills[s])}</div>`
          ).join('')}
          ${SKILLS_PERICIAS.filter(s => state.skills[s] === 0).slice(0, 3).map(s =>
            `<div class="ficha-row" style="opacity:0.3"><span>${s}</span>${dotsHTML(0)}</div>`
          ).join('')}
        </div>
        <div class="ficha-section">
          <h3>Conhecimentos</h3>
          ${SKILLS_KNOWLEDGE.filter(s => state.skills[s] > 0).map(s =>
            `<div class="ficha-row"><span>${s}</span>${dotsHTML(state.skills[s])}</div>`
          ).join('')}
          ${SKILLS_KNOWLEDGE.filter(s => state.skills[s] === 0).slice(0, 3).map(s =>
            `<div class="ficha-row" style="opacity:0.3"><span>${s}</span>${dotsHTML(0)}</div>`
          ).join('')}
        </div>
      </div>

      <div class="ficha-section" style="margin-top:1rem">
        <h3>Disciplinas</h3>
        <div class="ficha-3col">
          ${Object.entries(state.disciplines)
            .filter(([, v]) => v > 0)
            .map(([d, v]) => `<div class="ficha-row"><span>${d}</span>${dotsHTML(v)}</div>`)
            .join('') || '<p style="color:var(--ink-light);font-style:italic;font-size:0.85rem">Nenhuma disciplina selecionada</p>'}
        </div>
      </div>
    </div>
  `;
}


/* ─────────────────────────────────────────
   SALVAR PERSONAGEM
───────────────────────────────────────── */

function saveChar() {
  const data = {
    name:       document.getElementById('charName')?.value,
    player:     document.getElementById('playerName')?.value,
    clan:       state.clan,
    concept:    document.getElementById('charConcept')?.value,
    nature:     document.getElementById('charNature')?.value,
    behavior:   document.getElementById('charBehavior')?.value,
    generation: document.getElementById('charGen')?.value,
    attrs:       state.attrs,
    skills:      state.skills,
    disciplines: state.disciplines,
    backgrounds: state.backgrounds,
    virtues:     state.virtues,
    derived:     getDerived()
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = (data.name || 'personagem') + '_vampiro.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Ficha salva!');
}


/* ─────────────────────────────────────────
   TOAST
───────────────────────────────────────── */

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}


/* ─────────────────────────────────────────
   HOOK SIDEBAR (futuro)
───────────────────────────────────────── */

function updateSidebar() {
  // reservado para contexto dinâmico no futuro
}


/* ─────────────────────────────────────────
   ASSISTENTE IA
───────────────────────────────────────── */

const AI_SYSTEM_PROMPT = `Você é um assistente especialista em Vampiro: A Máscara (Edição 20º Aniversário), o RPG de mesa da White Wolf.
Responda SEMPRE em português brasileiro.
Seja preciso e use terminologia do livro (Narrador, Membros, Cainitas, Abraço, etc).
Explique de forma clara e didática, como um veterano do jogo ensinando iniciantes.
Seja conciso — no máximo 3 parágrafos por resposta.
Quando fizer sentido, use exemplos práticos de jogo.`;

const aiHistory = [];

async function sendAI() {
  const input = document.getElementById('aiInput');
  const msg   = input.value.trim();
  if (!msg) return;

  input.value = '';
  addAIMsg('user', msg);
  aiHistory.push({ role: 'user', content: msg });

  const loadingId = addAILoading();

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model:      'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system:     AI_SYSTEM_PROMPT,
        messages:   aiHistory.map(m => ({ role: m.role, content: m.content }))
      })
    });

    const data  = await res.json();
    removeLoading(loadingId);
    const reply = data.content?.[0]?.text || 'Desculpe, não consegui responder.';
    addAIMsg('assistant', reply);
    aiHistory.push({ role: 'assistant', content: reply });

    // Limita o histórico para não crescer demais
    if (aiHistory.length > 20) aiHistory.splice(0, 2);

  } catch (e) {
    removeLoading(loadingId);
    addAIMsg('assistant', 'Erro ao conectar com a IA. Verifique sua conexão.');
  }
}

function askQuick(q) {
  document.getElementById('aiInput').value = q;
  sendAI();
}

function aiKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendAI();
  }
}

function addAIMsg(role, text) {
  const container = document.getElementById('aiMessages');
  const div       = document.createElement('div');
  div.className   = 'ai-msg ' + role;
  div.innerHTML   = `
    <div class="msg-label">${role === 'assistant' ? '🩸 Assistente' : '👤 Você'}</div>
    ${escapeHtml(text).replace(/\n/g, '<br>')}
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

function addAILoading() {
  const container = document.getElementById('aiMessages');
  const div       = document.createElement('div');
  div.className   = 'ai-msg assistant';
  div.id          = 'loading-' + Date.now();
  div.innerHTML   = `
    <div class="msg-label">🩸 Assistente</div>
    <div class="ai-loading"><span></span><span></span><span></span></div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div.id;
}

function removeLoading(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function escapeHtml(s) {
  return s
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;');
}


/* ─────────────────────────────────────────
   INICIALIZAÇÃO
───────────────────────────────────────── */

(function init() {
  renderClans();
  initAttrRender();
  initSkillRender();
  renderDiscGrid();
  renderBackgrounds();
  renderVirtues();
  updateDerived();
})();
