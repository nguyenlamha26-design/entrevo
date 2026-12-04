// =====================================================================
//  Entrevo — personnages et décors dessinés en SVG.
//  Les recruteurs sont fictifs : leur apparence est tirée d'une « graine »
//  (l'id du scénario), toujours la même pour un même scénario.
// =====================================================================

const PEAUX = [['#f6d7c3', '#e9bfa6'], ['#f1c6a0', '#e0ad86'], ['#dca47a', '#c98e64'], ['#b97a52', '#a26843'], ['#8d5636', '#7a472b'], ['#5f3a24', '#4e2f1c']];
const CHEVEUX = ['#1f1a17', '#3b2a20', '#6b4a2f', '#a0673a', '#d8b36a', '#8a8a8a', '#4a2a3a'];
const NOMS = {
  f: ['Sophie Tremblay', 'Amina Diallo', 'Linh Nguyễn', 'Isabelle Gagnon', 'Priya Sharma', 'María González', 'Chloé Bouchard', 'Fatima El Amrani', 'Mei Chen', 'Julie Côté', 'Thu Trần', 'Grace Okafor', 'Nadia Haddad', 'Émilie Fortin'],
  m: ['Marc Lavoie', 'Karim Benali', 'Minh Phạm', 'Jean-François Roy', 'David Kim', 'Olivier Pelletier', 'Samuel Mensah', 'Luis Herrera', 'Étienne Morin', 'Huy Lê', 'Raj Patel', 'Thomas Fortin', 'Youssef Amrani', 'Alexandre Dubé'],
};
const ROLES = {
  rh: L('Conseillère en recrutement', 'Talent acquisition advisor', 'Chuyên viên tuyển dụng'),
  rhM: L('Conseiller en recrutement', 'Talent acquisition advisor', 'Chuyên viên tuyển dụng'),
  gest: L('Gestionnaire du service', 'Department manager', 'Trưởng bộ phận'),
  dir: L('Directrice', 'Director', 'Giám đốc'),
  dirM: L('Directeur', 'Director', 'Giám đốc'),
};
const TENUES = {
  tech: [['#334155', 'tshirt'], ['#4f46e5', 'hoodie'], ['#0f766e', 'chemise']],
  sante: [['#2a9d8f', 'blouse'], ['#3b82f6', 'blouse'], ['#ffffff', 'sarrau']],
  vente: [['#1e293b', 'veston'], ['#b45309', 'polo'], ['#7c2d12', 'chemise']],
  resto: [['#111827', 'tablier'], ['#7f1d1d', 'chemise'], ['#f8fafc', 'chef']],
  admin: [['#1e3a8a', 'veston'], ['#374151', 'veston'], ['#0e7490', 'chemise']],
  educ: [['#6d28d9', 'cardigan'], ['#be185d', 'chemise'], ['#065f46', 'cardigan']],
  marketing: [['#db2777', 'tshirt'], ['#111827', 'veston'], ['#f59e0b', 'chemise']],
  metiers: [['#f97316', 'dossard'], ['#1d4ed8', 'polo'], ['#475569', 'chemise']],
  gestion: [['#0f172a', 'veston'], ['#115e59', 'veston'], ['#4c1d95', 'chemise']],
  debut: [['#16a34a', 'polo'], ['#2563eb', 'tshirt'], ['#9333ea', 'cardigan']],
};

function hacher(txt) {
  let h = 2166136261;
  for (const c of txt) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function hasard(graine) {
  let s = hacher(graine) || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 10000) / 10000; };
}
const choisir = (r, liste) => liste[Math.floor(r() * liste.length)];

// Crée l'apparence d'un recruteur à partir d'une graine.
function creerRecruteur(graine, domaine, rang = 0) {
  const r = hasard(graine + ':' + rang);
  const genre = r() < 0.55 ? 'f' : 'm';
  const coiffures = genre === 'f' ? ['long', 'chignon', 'carre', 'boucle', 'hijab', 'frange', 'queue'] : ['court', 'rase', 'boucle', 'cote', 'court', 'degarni'];
  const coiffure = choisir(r, coiffures);
  const [couleur, style] = choisir(r, TENUES[domaine] || TENUES.admin);
  const age = r();
  const p = {
    genre,
    nom: choisir(r, NOMS[genre]),
    peau: Math.floor(r() * PEAUX.length),
    coiffure,
    cheveux: age > 0.85 ? CHEVEUX[5] : choisir(r, CHEVEUX.slice(0, 5)),
    voile: choisir(r, ['#7c3aed', '#0f766e', '#be123c', '#1e3a8a', '#a16207']),
    lunettes: r() < 0.38,
    barbe: genre === 'm' && r() < 0.4 ? choisir(r, ['courte', 'moustache', 'pleine']) : null,
    boucles: genre === 'f' && coiffure !== 'hijab' && r() < 0.5,
    tenue: couleur, style,
    sourire: 0.6 + r() * 0.4,
  };
  const role = rang === 0 ? (genre === 'f' ? ROLES.rh : ROLES.rhM) : rang === 1 ? ROLES.gest : (genre === 'f' ? ROLES.dir : ROLES.dirM);
  p.role = role;
  return p;
}

function assombrir(hex, f = 0.82) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

// Dessine un personnage (buste) dans une boîte de 200 × 220.
function dessinerPersonne(p, idx = 0) {
  const [peau, peauOmbre] = PEAUX[p.peau];
  const ch = p.cheveux;
  const tenue = p.tenue;
  const tenueOmbre = assombrir(tenue, 0.75);
  const clair = ['#ffffff', '#f8fafc'].includes(tenue);
  let arriere = '', avant = '', haut = '';

  // Cheveux derrière la tête
  if (p.coiffure === 'long') arriere = `<path d="M60 92 Q58 40 100 40 Q142 40 140 92 L146 170 Q100 182 54 170 Z" fill="${ch}"/>`;
  if (p.coiffure === 'carre') arriere = `<path d="M62 90 Q60 42 100 42 Q140 42 138 90 L140 138 Q100 146 60 138 Z" fill="${ch}"/>`;
  if (p.coiffure === 'boucle') arriere = [[70, 62], [100, 50], [130, 62], [62, 92], [138, 92], [66, 120], [134, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${p.genre === 'f' ? 22 : 17}" fill="${ch}"/>`).join('');
  if (p.coiffure === 'queue') arriere = `<path d="M128 70 Q160 90 150 150 Q140 120 126 98 Z" fill="${ch}"/>`;
  if (p.coiffure === 'hijab') arriere = `<path d="M54 100 Q52 36 100 34 Q148 36 146 100 L156 176 Q100 196 44 176 Z" fill="${p.voile}"/>`;

  // Corps et tenue
  let corps = `<path d="M26 222 Q28 170 68 158 L132 158 Q172 170 174 222 Z" fill="${tenue}" ${clair ? 'stroke="#cbd5e1" stroke-width="1.5"' : ''}/>`;
  let col = '';
  switch (p.style) {
    case 'veston':
      col = `<path d="M84 158 L100 196 L116 158 Z" fill="#f8fafc"/><path d="M100 172 L96 200 L100 206 L104 200 Z" fill="${assombrir(p.voile, 0.9)}"/>
        <path d="M68 158 L100 214 L86 158 Z" fill="${tenueOmbre}"/><path d="M132 158 L100 214 L114 158 Z" fill="${tenueOmbre}"/>`; break;
    case 'chemise':
      col = `<path d="M84 156 L100 176 L116 156 L112 150 L100 164 L88 150 Z" fill="${assombrir(tenue, 1.25)}"/><circle cx="100" cy="190" r="2" fill="${tenueOmbre}"/><circle cx="100" cy="204" r="2" fill="${tenueOmbre}"/>`; break;
    case 'polo':
      col = `<path d="M84 156 L100 170 L116 156 L112 150 L100 160 L88 150 Z" fill="${tenueOmbre}"/><rect x="98" y="166" width="4" height="20" fill="${tenueOmbre}"/>`; break;
    case 'tshirt':
      col = `<path d="M86 158 Q100 172 114 158" fill="none" stroke="${tenueOmbre}" stroke-width="4"/>`; break;
    case 'hoodie':
      col = `<path d="M74 160 Q100 186 126 160" fill="none" stroke="${tenueOmbre}" stroke-width="8"/><line x1="94" y1="176" x2="92" y2="200" stroke="#e2e8f0" stroke-width="2"/><line x1="106" y1="176" x2="108" y2="200" stroke="#e2e8f0" stroke-width="2"/>`; break;
    case 'blouse':
      col = `<path d="M86 158 L100 180 L114 158" fill="none" stroke="${tenueOmbre}" stroke-width="4"/><rect x="118" y="186" width="18" height="12" rx="2" fill="${tenueOmbre}"/>`; break;
    case 'sarrau':
      col = `<path d="M84 158 L100 200 L116 158 Z" fill="#60a5fa"/><path d="M70 158 L100 218 L88 158 Z" fill="#e2e8f0"/><path d="M130 158 L100 218 L112 158 Z" fill="#e2e8f0"/>
        <path d="M76 190 Q70 200 78 210 M78 210 Q90 212 92 200" fill="none" stroke="#334155" stroke-width="2.5"/>`; break;
    case 'cardigan':
      col = `<path d="M86 158 Q100 170 114 158 L114 222 L86 222 Z" fill="#f1f5f9"/><line x1="100" y1="168" x2="100" y2="222" stroke="${tenueOmbre}" stroke-width="1"/>`; break;
    case 'tablier':
      col = `<path d="M86 158 Q100 168 114 158" fill="none" stroke="#e5e7eb" stroke-width="3"/><path d="M76 178 L124 178 L128 222 L72 222 Z" fill="#a16207"/><path d="M76 178 L84 160 M124 178 L116 160" stroke="#a16207" stroke-width="3"/>`; break;
    case 'chef':
      col = `<circle cx="92" cy="182" r="3" fill="#94a3b8"/><circle cx="108" cy="182" r="3" fill="#94a3b8"/><circle cx="92" cy="198" r="3" fill="#94a3b8"/><circle cx="108" cy="198" r="3" fill="#94a3b8"/><path d="M84 158 L100 172 L116 158" fill="none" stroke="#cbd5e1" stroke-width="3"/>`;
      break;
    case 'dossard':
      corps = `<path d="M26 222 Q28 170 68 158 L132 158 Q172 170 174 222 Z" fill="#334155"/>`;
      col = `<path d="M52 170 L84 160 L92 222 L44 222 Z M148 170 L116 160 L108 222 L156 222 Z" fill="${tenue}"/>
        <path d="M48 196 L90 192 M152 196 L110 192" stroke="#e5e7eb" stroke-width="5"/>`; break;
  }

  // Cheveux devant
  const cap = (d) => `<path d="${d}" fill="${ch}"/>`;
  switch (p.coiffure) {
    case 'long': avant = cap('M64 92 Q60 46 100 44 Q140 46 136 92 Q128 66 104 62 Q92 76 66 84 Z'); break;
    case 'carre': avant = cap('M64 90 Q62 46 100 44 Q138 46 136 90 Q130 68 100 64 Q74 66 64 90 Z'); break;
    case 'chignon': avant = `<circle cx="100" cy="44" r="16" fill="${ch}"/>` + cap('M64 90 Q62 50 100 50 Q138 50 136 90 Q126 64 100 64 Q74 64 64 90 Z'); break;
    case 'frange': arriere = `<path d="M60 92 Q58 40 100 40 Q142 40 140 92 L142 150 Q100 160 58 150 Z" fill="${ch}"/>`; avant = cap('M64 90 Q62 44 100 44 Q138 44 136 90 L132 82 Q100 76 68 82 Z'); break;
    case 'queue': avant = cap('M64 90 Q62 48 100 46 Q138 48 136 90 Q128 62 100 62 Q74 64 64 90 Z'); break;
    case 'boucle': avant = [[76, 62], [92, 54], [108, 54], [124, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${ch}"/>`).join(''); break;
    case 'court': avant = cap('M66 88 Q62 50 100 48 Q138 50 134 88 Q130 70 118 66 Q100 72 80 66 Q70 72 66 88 Z'); break;
    case 'cote': avant = cap('M66 88 Q62 46 104 46 Q140 50 134 86 Q128 66 112 62 Q86 58 72 70 Q68 76 66 88 Z'); break;
    case 'rase': avant = `<path d="M67 84 Q66 54 100 52 Q134 54 133 84 Q120 64 100 64 Q80 64 67 84 Z" fill="${ch}" opacity=".55"/>`; break;
    case 'degarni': avant = `<path d="M66 96 Q64 76 72 70 L74 92 Z M134 96 Q136 76 128 70 L126 92 Z" fill="${ch}"/>`; break;
    case 'hijab': avant = `<path d="M62 100 Q60 46 100 44 Q140 46 138 100 Q136 64 100 62 Q64 64 62 100 Z" fill="${p.voile}"/>`; break;
  }

  const barbe = p.barbe === 'pleine' ? `<path d="M70 104 Q72 140 100 142 Q128 140 130 104 Q124 126 100 128 Q76 126 70 104 Z" fill="${ch}"/>`
    : p.barbe === 'courte' ? `<path d="M72 108 Q76 136 100 138 Q124 136 128 108 Q122 128 100 130 Q78 128 72 108 Z" fill="${ch}" opacity=".5"/>`
      : p.barbe === 'moustache' ? `<path d="M88 113 Q100 108 112 113 Q100 116 88 113 Z" fill="${ch}"/>` : '';
  const lunettes = p.lunettes ? `<g fill="none" stroke="#1f2937" stroke-width="2.4"><rect x="74" y="88" width="22" height="16" rx="6"/><rect x="104" y="88" width="22" height="16" rx="6"/><path d="M96 95 L104 95"/></g>` : '';
  const boucles = p.boucles ? `<circle cx="66" cy="110" r="3.2" fill="#facc15"/><circle cx="134" cy="110" r="3.2" fill="#facc15"/>` : '';
  const oreilles = p.coiffure === 'hijab' ? '' : `<ellipse cx="66" cy="98" rx="7" ry="9" fill="${peauOmbre}"/><ellipse cx="134" cy="98" rx="7" ry="9" fill="${peauOmbre}"/>`;
  const courbe = 118 + p.sourire * 6;

  return `<g class="personne" data-i="${idx}">
    ${arriere}
    ${corps}
    <rect x="88" y="128" width="24" height="34" rx="10" fill="${peauOmbre}"/>
    ${col}
    ${oreilles}
    <ellipse cx="100" cy="96" rx="34" ry="40" fill="${peau}"/>
    ${barbe}
    <ellipse cx="80" cy="112" rx="6" ry="3.5" fill="#f472b6" opacity=".22"/><ellipse cx="120" cy="112" rx="6" ry="3.5" fill="#f472b6" opacity=".22"/>
    <path d="M78 86 Q85 82 92 85 M108 85 Q115 82 122 86" fill="none" stroke="${p.cheveux === CHEVEUX[4] ? '#8a6a3a' : '#2b211c'}" stroke-width="2.6" stroke-linecap="round"/>
    <g class="yeux"><ellipse cx="85" cy="96" rx="3.6" ry="4.4" fill="#1f1a17"/><ellipse cx="115" cy="96" rx="3.6" ry="4.4" fill="#1f1a17"/>
      <circle cx="86.2" cy="94.6" r="1.2" fill="#fff"/><circle cx="116.2" cy="94.6" r="1.2" fill="#fff"/></g>
    ${lunettes}
    <path d="M100 100 Q97 108 101 110" fill="none" stroke="${peauOmbre}" stroke-width="2.4" stroke-linecap="round"/>
    <g class="bouche"><path class="sourire" d="M90 118 Q100 ${courbe} 110 118" fill="none" stroke="#7a2e2e" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse class="ouverte" cx="100" cy="119" rx="6.5" ry="4" fill="#6b2323"/></g>
    ${avant}
    ${boucles}
  </g>`;
}

// Petit avatar rond (tête et épaules)
function avatarSVG(p, taille = 56) {
  return `<svg class="avatar" width="${taille}" height="${taille}" viewBox="30 28 140 140" aria-hidden="true">${dessinerPersonne(p)}</svg>`;
}

// Décor de la salle d'entretien
const DECORS = {
  bureau: { mur: ['#e0e7ff', '#c7d2fe'], sol: '#a5b4fc' },
  clinique: { mur: ['#d1fae5', '#a7f3d0'], sol: '#6ee7b7' },
  boutique: { mur: ['#fef3c7', '#fde68a'], sol: '#fcd34d' },
  resto: { mur: ['#fee2e2', '#fecaca'], sol: '#fca5a5' },
  classe: { mur: ['#ede9fe', '#ddd6fe'], sol: '#c4b5fd' },
  studio: { mur: ['#fce7f3', '#fbcfe8'], sol: '#f9a8d4' },
  atelier: { mur: ['#ffedd5', '#fed7aa'], sol: '#fdba74' },
  campus: { mur: ['#ecfccb', '#d9f99d'], sol: '#bef264' },
};
const ACCESSOIRES = {
  tech: ['💻', '☕'], sante: ['🩺', '📋'], vente: ['🛍️', '🏷️'], resto: ['🍽️', '🥖'], admin: ['📊', '📎'],
  educ: ['📚', '🍎'], marketing: ['🎨', '📱'], metiers: ['⛑️', '🔧'], gestion: ['📈', '☕'], debut: ['🎓', '📓'],
};

function decorFond(decor, couleur) {
  const d = DECORS[decor] || DECORS.bureau;
  let props = '';
  if (decor === 'bureau' || decor === 'campus') {
    props = `<g transform="translate(40 40)"><rect width="150" height="110" rx="10" fill="#bae6fd"/>
      <rect x="10" y="60" width="22" height="50" fill="#94a3b8"/><rect x="36" y="40" width="26" height="70" fill="#64748b"/><rect x="66" y="70" width="20" height="40" fill="#94a3b8"/><rect x="90" y="30" width="30" height="80" fill="#475569"/><rect x="124" y="55" width="18" height="55" fill="#94a3b8"/>
      ${decor === 'campus' ? '<circle cx="40" cy="80" r="30" fill="#4ade80"/><circle cx="110" cy="85" r="34" fill="#22c55e"/>' : ''}
      <rect width="150" height="110" rx="10" fill="none" stroke="#fff" stroke-width="6"/><line x1="75" y1="0" x2="75" y2="110" stroke="#fff" stroke-width="5"/></g>
      <g transform="translate(470 120)"><rect x="-14" y="40" width="28" height="36" rx="4" fill="#b45309"/><ellipse cx="-12" cy="30" rx="12" ry="24" fill="#16a34a" transform="rotate(-20)"/><ellipse cx="12" cy="30" rx="12" ry="24" fill="#22c55e" transform="rotate(20)"/><ellipse cx="0" cy="22" rx="10" ry="26" fill="#15803d"/></g>
      <rect x="430" y="40" width="80" height="60" rx="6" fill="${couleur}" opacity=".85"/><circle cx="455" cy="66" r="12" fill="#fff" opacity=".6"/><path d="M440 96 L470 70 L500 96 Z" fill="#fff" opacity=".5"/>`;
  } else if (decor === 'clinique') {
    props = `<g transform="translate(70 50)"><rect width="70" height="70" rx="14" fill="#fff"/><rect x="28" y="12" width="14" height="46" rx="3" fill="#ef4444"/><rect x="12" y="28" width="46" height="14" rx="3" fill="#ef4444"/></g>
      <g transform="translate(440 40)"><rect width="90" height="110" rx="8" fill="#fff"/><rect x="10" y="14" width="70" height="6" rx="3" fill="#94a3b8"/><rect x="10" y="30" width="56" height="6" rx="3" fill="#cbd5e1"/><rect x="10" y="46" width="64" height="6" rx="3" fill="#cbd5e1"/><path d="M14 80 L30 80 L38 64 L48 96 L56 74 L76 74" fill="none" stroke="#10b981" stroke-width="3"/></g>`;
  } else if (decor === 'boutique') {
    props = [0, 1, 2].map((r) => `<rect x="30" y="${60 + r * 50}" width="170" height="6" fill="#b45309"/>` +
      [0, 1, 2, 3, 4].map((c) => `<rect x="${38 + c * 32}" y="${30 + r * 50}" width="24" height="30" rx="4" fill="${['#f97316', '#3b82f6', '#ec4899', '#22c55e', '#a855f7'][(c + r) % 5]}"/>`).join('')).join('') +
      `<g transform="translate(450 50)"><rect width="100" height="60" rx="10" fill="${couleur}"/><text x="50" y="40" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">-30%</text></g>`;
  } else if (decor === 'resto') {
    props = `<g stroke="#7f1d1d" stroke-width="2">${[0, 1, 2, 3, 4, 5].map((r) => `<line x1="0" y1="${30 + r * 34}" x2="600" y2="${30 + r * 34}" opacity=".18"/>`).join('')}</g>
      ${[110, 300, 490].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="40" stroke="#1f2937" stroke-width="2"/><path d="M${x - 22} 60 Q${x} 30 ${x + 22} 60 Z" fill="#1f2937"/><circle cx="${x}" cy="64" r="8" fill="#fde68a"/>`).join('')}
      <g transform="translate(420 90)"><rect width="130" height="100" rx="8" fill="#1f2937"/><text x="65" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#fde68a">MENU</text><rect x="16" y="44" width="98" height="4" rx="2" fill="#9ca3af"/><rect x="16" y="58" width="80" height="4" rx="2" fill="#9ca3af"/><rect x="16" y="72" width="90" height="4" rx="2" fill="#9ca3af"/></g>`;
  } else if (decor === 'classe') {
    props = `<g transform="translate(30 40)"><rect width="200" height="120" rx="8" fill="#14532d"/><rect width="200" height="120" rx="8" fill="none" stroke="#a16207" stroke-width="8"/>
      <text x="22" y="52" font-size="30" fill="#f8fafc" font-family="cursive">A b c</text><text x="22" y="98" font-size="26" fill="#f8fafc" font-family="cursive">1 + 2 = 3</text></g>
      <g transform="translate(450 60)">${[0, 1, 2].map((r) => `<rect x="0" y="${r * 44 + 40}" width="110" height="6" fill="#92400e"/>` + [0, 1, 2, 3, 4, 5].map((c) => `<rect x="${6 + c * 17}" y="${r * 44 + (c % 2 ? 10 : 6)}" width="13" height="${c % 2 ? 30 : 34}" fill="${['#ef4444', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899'][(c + r) % 6]}"/>`).join('')).join('')}</g>`;
  } else if (decor === 'studio') {
    props = `<g transform="translate(40 40)"><rect width="90" height="120" rx="6" fill="#fff"/><circle cx="45" cy="50" r="28" fill="#f472b6"/><rect x="16" y="90" width="58" height="8" rx="4" fill="#111827"/></g>
      <g transform="translate(150 70)"><rect width="70" height="70" rx="6" fill="#111827"/><path d="M10 60 L35 20 L60 60 Z" fill="#facc15"/></g>
      <g transform="translate(430 40)"><rect width="120" height="90" rx="10" fill="${couleur}"/><circle cx="36" cy="40" r="18" fill="#fde047"/><circle cx="74" cy="52" r="22" fill="#38bdf8" opacity=".85"/></g>`;
  } else if (decor === 'atelier') {
    props = `<g transform="translate(30 40)"><rect width="210" height="120" rx="8" fill="#d6d3d1"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${14 + (i % 10) * 20}" cy="${14 + Math.floor(i / 10) * 30}" r="2.5" fill="#78716c"/>`).join('')}
      <text x="30" y="70" font-size="38">🔧</text><text x="90" y="70" font-size="38">🔨</text><text x="150" y="70" font-size="38">🪛</text></g>
      <g transform="translate(450 60)"><rect width="100" height="100" rx="10" fill="#facc15"/><path d="M50 18 L88 84 L12 84 Z" fill="#111827"/><text x="50" y="76" text-anchor="middle" font-size="36" font-weight="900" fill="#facc15">!</text></g>`;
  }
  return `<defs><linearGradient id="mur-${decor}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.mur[0]}"/><stop offset="1" stop-color="${d.mur[1]}"/></linearGradient></defs>
    <rect width="600" height="340" fill="url(#mur-${decor})"/>${props}<rect y="250" width="600" height="90" fill="${d.sol}" opacity=".6"/>`;
}

// Scène complète : décor, recruteur(s) et bureau.
function dessinerScene(domaine, recruteurs) {
  const dom = DOMAINES.find((x) => x.id === domaine) || DOMAINES[0];
  const n = recruteurs.length;
  const pos = n === 1 ? [[200, 66, 1]] : n === 2 ? [[95, 70, 0.98], [305, 70, 0.98]] : [[30, 82, 0.86], [200, 74, 0.9], [370, 82, 0.86]];
  const gens = recruteurs.map((p, i) => {
    const [x, y, s] = pos[i];
    return `<g transform="translate(${x} ${y}) scale(${s})">${dessinerPersonne(p, i)}</g>`;
  }).join('');
  const [a1, a2] = ACCESSOIRES[domaine] || ['📁', '☕'];
  const plaques = recruteurs.map((p, i) => {
    const [x, , s] = pos[i];
    const cx = x + 100 * s;
    return `<g transform="translate(${cx - 62} 284)"><rect width="124" height="26" rx="6" fill="#1f2937"/><text x="62" y="17.5" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">${p.nom}</text></g>`;
  }).join('');
  return `<svg class="scene-svg" viewBox="0 0 600 340" role="img" aria-label="${recruteurs.map((p) => p.nom).join(', ')}">
    ${decorFond(dom.decor, dom.couleur)}
    ${gens}
    <path d="M0 262 L600 262 L600 340 L0 340 Z" fill="#8b5e3c"/><rect y="256" width="600" height="12" rx="4" fill="#a87148"/>
    <text x="40" y="258" font-size="34">${a1}</text><text x="530" y="258" font-size="30">${a2}</text>
    ${plaques}
    <rect class="voile-nuit" width="600" height="340" fill="#0b1020"/>
  </svg>`;
}
