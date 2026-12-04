// =====================================================================
//  Entrevo — application : navigation, recherche, simulation, bilan.
// =====================================================================

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const main = $('#contenu');
const STOCK = 'entrevo.';
const lire = (k, d) => { try { const v = localStorage.getItem(STOCK + k); return v ? JSON.parse(v) : d; } catch { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem(STOCK + k, JSON.stringify(v)); } catch { /* stockage plein ou bloqué */ } };

// ---------- Langue ----------
function langueInitiale() {
  const url = new URLSearchParams(location.search).get('lang');
  if (url && UI[url]) return url;
  const s = lire('lang');
  if (s && UI[s]) return s;
  const nav = (navigator.language || 'fr').slice(0, 2);
  return UI[nav] ? nav : 'fr';
}
let lang = langueInitiale();
const t = (cle) => cle.split('.').reduce((o, k) => (o ? o[k] : undefined), UI[lang]) ?? cle.split('.').reduce((o, k) => (o ? o[k] : undefined), UI.fr);
const tr = (o) => (o ? o[lang] || o.fr : '');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// « Infirmier·ère » devient « infirmier infirmière » pour que la recherche trouve les deux formes.
const formesInclusives = (s) => String(s).replace(/(\p{L}+)·(\p{L}+)/gu, (m, a, b) => `${a} ${a.slice(0, a.length - (b.length - 1))}${b}`);
const sansAccents = (s) => formesInclusives(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[’']/g, "'");

function appliquerLangue() {
  document.documentElement.lang = lang;
  document.title = t('titre');
  $('meta[name="description"]').content = t('descr');
  $$('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
  $$('.nav a').forEach((a) => { a.title = t('nav.' + a.dataset.route); });
  $$('[data-lang]').forEach((b) => b.classList.toggle('actif', b.dataset.lang === lang));
  $('#recherche-champ').placeholder = t('chercherPh');
  $('[data-theme-bascule]').setAttribute('aria-label', document.documentElement.dataset.theme === 'sombre' ? t('themeClair') : t('themeSombre'));
}

// ---------- Thème ----------
$('[data-theme-bascule]').addEventListener('click', () => {
  const nv = document.documentElement.dataset.theme === 'sombre' ? 'clair' : 'sombre';
  document.documentElement.dataset.theme = nv;
  localStorage.setItem('entrevo.theme', nv);
  appliquerLangue();
});
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang; ecrire('lang', lang); appliquerLangue(); index = null; router(true);
}));

function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('visible');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('visible'), 2200);
}

// ---------- Données utiles ----------
const domaine = (id) => DOMAINES.find((d) => d.id === id) || DOMAINES[0];
const scenario = (id) => SCENARIOS.find((s) => s.id === id);
const recruteursDe = (s) => {
  const n = s.type === 'panel' ? (s.niveau === 'experimente' ? 3 : 2) : 1;
  return Array.from({ length: n }, (_, i) => creerRecruteur(s.id, s.d, i));
};
const couleurNote = (n) => (n >= 75 ? 'var(--ok)' : n >= 50 ? 'var(--moyen)' : 'var(--faible)');

function puces(s) {
  const d = domaine(s.d);
  return `<span class="puce couleur" style="--c:${d.couleur}">${t('niveaux.' + s.niveau)}</span>
    <span class="puce">${t('types.' + s.type)}</span>
    <span class="puce">⏱ ${s.duree} ${t('minutes')}</span>`;
}
function carteScenario(s) {
  const d = domaine(s.d);
  const r = recruteursDe(s);
  return `<a class="carte verre" href="#/scenario/${s.id}" style="--c:${d.couleur}">
    <div class="carte-tete">${avatarSVG(r[0], 54)}<div><h3>${esc(tr(s.poste))}</h3><span class="rec">${r.map((p) => esc(p.nom)).join(' · ')}</span></div></div>
    <p>${esc(tr(s.contexte))}</p>
    <div class="meta">${puces(s)}</div>
  </a>`;
}

// ---------- Routeur ----------
let sim = null; // simulation en cours
function router(garderPosition) {
  arreterVoix();
  const [route = '', a, b] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  $$('.nav a').forEach((l) => l.classList.toggle('actif', l.dataset.route === (route || 'accueil') || (route === 'scenario' && l.dataset.route === 'scenarios')));
  const y = window.scrollY;
  switch (route) {
    case 'scenarios': pageScenarios(a); break;
    case 'scenario': pageBrief(a); break;
    case 'salle': pageSalle(a); break;
    case 'pratique': pagePratique(a); break;
    case 'bilan': pageBilan(a); break;
    case 'questions': pageQuestions(a); break;
    case 'atelier': pageAtelier(a || 'cv', b); break;
    case 'parcours': pageParcours(); break;
    default: pageAccueil();
  }
  if (garderPosition === true) window.scrollTo(0, y); else if (route !== 'questions' || !a) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => router());

// ---------- Accueil ----------
function pageAccueil() {
  const vedette = SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
  const histo = lire('historique', []);
  const dernier = histo[0];
  main.innerHTML = `<div class="page">
    <section class="hero verre">
      <div>
        <p class="sur">${t('heroSur')}</p>
        <h1>${t('heroTitre')}</h1>
        <p>${t('heroTexte')}</p>
        <div class="hero-actions">
          <a class="btn primaire" href="#/scenarios">🎭 ${t('heroGo')}</a>
          <a class="btn" href="#/questions">❓ ${t('heroQ')}</a>
        </div>
      </div>
      <a class="hero-scene" href="#/scenario/${vedette.id}" title="${esc(tr(vedette.poste))}">${dessinerScene(vedette.d, recruteursDe(vedette))}</a>
    </section>
    <div class="stats">
      ${[SCENARIOS.length, DOMAINES.length, QUESTIONS.length, 3].map((n, i) => `<div class="stat verre"><b>${n}</b><span>${t('stats')[i]}</span></div>`).join('')}
    </div>
    ${dernier ? `<div class="section-titre"><h2>${t('reprendre')}</h2></div>
      <a class="histo-ligne verre" href="#/bilan/${dernier.id}" style="text-decoration:none;color:inherit">${ligneHisto(dernier)}</a>` : ''}
    <div class="section-titre"><h2>${t('comment')}</h2></div>
    <div class="etapes">${t('etapes').map(([ic, h, p]) => `<div class="etape verre"><div class="ic">${ic}</div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
    <div class="section-titre"><h2>${t('domainesTitre')}</h2><a href="#/scenarios">${t('nav.scenarios')} →</a></div>
    <div class="domaines">${DOMAINES.map((d) => {
      const n = SCENARIOS.filter((s) => s.d === d.id).length;
      return `<a class="domaine verre" href="#/scenarios/${d.id}" style="--c:${d.couleur}"><span class="ic">${d.icone}</span><span><b>${esc(tr(d.nom))}</b><small>${t('resultats')(n)}</small></span></a>`;
    }).join('')}</div>
    <div class="section-titre"><h2>${t('populaires')}</h2><a href="#/questions">${t('nav.questions')} →</a></div>
    <div class="qf-liste">${QUESTIONS.slice(0, 6).map((q, i) => `<a class="qf verre" href="#/questions/${q.id}" style="text-decoration:none;color:inherit"><div style="display:flex;gap:12px;align-items:center;padding:14px 18px;font-weight:700"><span class="num">${i + 1}</span>${esc(tr(q.q))}<span style="margin-left:auto;color:var(--doux)">→</span></div></a>`).join('')}</div>
  </div>`;
}

// ---------- Liste des scénarios ----------
const filtres = { texte: '', domaine: '', niveau: '', type: '' };
function pageScenarios(dom) {
  if (dom !== undefined) filtres.domaine = DOMAINES.some((d) => d.id === dom) ? dom : '';
  main.innerHTML = `<div class="page">
    <section class="entete-page verre">
      <h1>${t('scTitre')}</h1><p>${t('scTexte')}</p>
      <div class="filtres">
        <label class="champ-filtre">🔍<input type="search" id="f-texte" placeholder="${t('filtrer')}" value="${esc(filtres.texte)}"></label>
        <div class="rangee-puces" data-f="domaine"><span class="lbl">${t('domaine')}</span>
          <button class="filtre" data-v="">${t('tous')}</button>
          ${DOMAINES.map((d) => `<button class="filtre" data-v="${d.id}" style="--c:${d.couleur}">${d.icone} ${esc(tr(d.nom))}</button>`).join('')}</div>
        <div class="rangee-puces" data-f="niveau"><span class="lbl">${t('niveau')}</span>
          <button class="filtre" data-v="">${t('tous')}</button>
          ${Object.keys(UI.fr.niveaux).map((k) => `<button class="filtre" data-v="${k}">${t('niveaux.' + k)}</button>`).join('')}</div>
        <div class="rangee-puces" data-f="type"><span class="lbl">${t('type')}</span>
          <button class="filtre" data-v="">${t('tous')}</button>
          ${Object.keys(UI.fr.types).map((k) => `<button class="filtre" data-v="${k}">${t('types.' + k)}</button>`).join('')}</div>
      </div>
    </section>
    <div class="compte"><span id="compte"></span><button class="btn petit" id="f-effacer">✕ ${t('effacer')}</button></div>
    <div id="liste"></div>
  </div>`;
  const majPuces = () => $$('.rangee-puces').forEach((r) => $$('.filtre', r).forEach((b) => b.classList.toggle('actif', b.dataset.v === filtres[r.dataset.f])));
  const afficher = () => {
    const mots = sansAccents(filtres.texte).split(/\s+/).filter(Boolean);
    const res = SCENARIOS.filter((s) => (!filtres.domaine || s.d === filtres.domaine) && (!filtres.niveau || s.niveau === filtres.niveau) && (!filtres.type || s.type === filtres.type)
      && mots.every((m) => sansAccents([tr(s.poste), tr(s.contexte), tr(domaine(s.d).nom), s.poste.fr, s.poste.en, s.poste.vi, ...s.q.map((x) => tr(x.q))].join(' ')).includes(m)));
    $('#compte').textContent = t('resultats')(res.length);
    $('#f-effacer').hidden = !(filtres.texte || filtres.domaine || filtres.niveau || filtres.type);
    $('#liste').innerHTML = res.length ? DOMAINES.filter((d) => res.some((s) => s.d === d.id)).map((d) => `
      <section class="groupe-domaine" style="--c:${d.couleur}"><h2><span class="ic">${d.icone}</span>${esc(tr(d.nom))}</h2>
      <div class="cartes">${res.filter((s) => s.d === d.id).map(carteScenario).join('')}</div></section>`).join('')
      : `<div class="vide verre">🤔 ${t('aucun')}</div>`;
    majPuces();
  };
  $('#f-texte').addEventListener('input', (e) => { filtres.texte = e.target.value; afficher(); });
  $$('.rangee-puces').forEach((r) => r.addEventListener('click', (e) => {
    const b = e.target.closest('.filtre'); if (!b) return;
    filtres[r.dataset.f] = b.dataset.v; afficher();
  }));
  $('#f-effacer').addEventListener('click', () => { Object.assign(filtres, { texte: '', domaine: '', niveau: '', type: '' }); $('#f-texte').value = ''; afficher(); });
  afficher();
}

// ---------- Briefing ----------
function pageBrief(id) {
  const s = scenario(id);
  if (!s) { location.hash = '#/scenarios'; return; }
  const d = domaine(s.d);
  const r = recruteursDe(s);
  const opts = lire('options', { voix: false, chrono: true, indices: true });
  main.innerHTML = `<div class="page" style="--c:${d.couleur}">
    <nav class="fil"><a href="#/scenarios">${t('nav.scenarios')}</a> › <a href="#/scenarios/${d.id}">${d.icone} ${esc(tr(d.nom))}</a> › <b>${esc(tr(s.poste))}</b></nav>
    <div class="brief">
      <div style="display:grid;gap:16px">
        <div class="scene">${dessinerScene(s.d, r)}</div>
        <div class="bloc verre"><h2>📋 ${t('contexte')}</h2><p style="margin:0">${esc(tr(s.contexte))}</p><div class="meta" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">${puces(s)}</div></div>
        <div class="bloc verre"><h2>👀 ${t('apercu')}</h2><ol class="apercu-q">${[OUVERTURES[0], ...s.q, CLOTURE].map((x) => `<li>${esc(tr(x.q))}</li>`).join('')}</ol></div>
      </div>
      <div style="display:grid;gap:16px;align-content:start">
        <div class="bloc verre"><h2>${r.length > 1 ? '👥 ' + t('recruteurs') : '🧑‍💼 ' + t('recruteur')}</h2>
          <div class="recruteurs-liste">${r.map((p) => `<div class="recruteur-mini">${avatarSVG(p, 52)}<div><b>${esc(p.nom)}</b><small>${esc(tr(p.role))}</small></div></div>`).join('')}</div></div>
        <div class="bloc verre"><h2>💡 ${t('conseilsAvant')}</h2><ul>${t('conseilsListe').map((c) => `<li>${c}</li>`).join('')}</ul></div>
        <div class="bloc verre"><h2>⚙️ ${t('options')}</h2>
          <label class="option"><input type="checkbox" id="o-voix" ${opts.voix ? 'checked' : ''}> 🔊 ${t('optVoix')}</label>
          <div id="etat-voix"></div>
          <label class="option"><input type="checkbox" id="o-chrono" ${opts.chrono ? 'checked' : ''}> ⏱️ ${t('optChrono')}</label>
          <label class="option"><input type="checkbox" id="o-indices" ${opts.indices ? 'checked' : ''}> 💡 ${t('optIndices')}</label>
        </div>
        <div class="actions"><a class="btn" href="#/scenarios">← ${t('retour')}</a><span class="espace"></span><a class="btn primaire" href="#/salle/${s.id}" id="entrer">🚪 ${t('entrer')}</a></div>
      </div>
    </div>
  </div>`;
  etatVoix($('#etat-voix'));
  $('#entrer').addEventListener('click', () => {
    ecrire('options', { voix: $('#o-voix').checked, chrono: $('#o-chrono').checked, indices: $('#o-indices').checked });
    sim = null;
  });
}

// ---------- Voix (synthèse et dictée) ----------
// Les voix dépendent de l'appareil et du navigateur : Chrome sous Windows n'a pas de voix
// vietnamienne, Edge en propose en ligne. Sans voix de la langue, on prévient au lieu de
// lire avec une voix étrangère (ou de rester muet sans rien dire).
let voixDispo = [];
const chargerVoix = () => { voixDispo = window.speechSynthesis ? speechSynthesis.getVoices() : []; };
const voixPrete = new Promise((ok) => {
  if (!window.speechSynthesis) { ok(); return; }
  chargerVoix();
  speechSynthesis.addEventListener('voiceschanged', () => { chargerVoix(); ok(); });
  if (voixDispo.length) ok(); else setTimeout(ok, 2500);
});
function voixPour(lg) {
  const codes = LANGUES[lg].voix.map((c) => c.toLowerCase());
  const langue = (x) => x.lang.replace('_', '-').toLowerCase();
  const rang = (x) => {
    const exact = codes.findIndex((c) => langue(x).startsWith(c));
    return (exact < 0 ? codes.length : exact) * 2 - (/natural|online|google|premium|enhanced/i.test(x.name) ? 1 : 0);
  };
  return voixDispo.filter((x) => langue(x).split('-')[0] === lg).sort((a, b) => rang(a) - rang(b))[0] || null;
}
let parole = 0;
async function parler(texte, fin) {
  const id = ++parole;
  const finir = () => { if (id === parole && fin) fin(); };
  if (!window.speechSynthesis) { finir(); return; }
  await voixPrete;
  if (id !== parole) return;
  const v = voixPour(lang);
  if (!v) { toast('🔇 ' + t('voix.absente')); finir(); return; }
  speechSynthesis.cancel();
  // Chrome coupe les longues phrases (~15 s) : on lit par morceaux.
  const morceaux = [];
  (texte.match(/[^.!?…]+[.!?…]*\s*/g) || [texte]).forEach((m) => {
    const d = morceaux.length - 1;
    if (d >= 0 && (morceaux[d] + m).length < 160) morceaux[d] += m; else morceaux.push(m);
  });
  let k = 0;
  const suivant = () => {
    if (id !== parole) return;
    if (k >= morceaux.length) { finir(); return; }
    const u = new SpeechSynthesisUtterance(morceaux[k++].trim());
    u.voice = v; u.lang = v.lang; u.rate = 1; u.pitch = 1;
    u.onend = suivant;
    u.onerror = (e) => { if (!['interrupted', 'canceled'].includes(e.error)) suivant(); };
    speechSynthesis.speak(u);
  };
  setTimeout(suivant, 80); // juste après cancel(), Chrome ignore parfois la lecture
}
// Encadré : voix trouvée (avec bouton d'essai) ou absente (avec solutions).
function etatVoix(cible) {
  if (!cible) return;
  voixPrete.then(() => {
    const v = window.speechSynthesis && voixPour(lang);
    cible.innerHTML = v
      ? `<div class="actions"><small style="color:var(--ok);font-weight:700">✓ ${t('voix.ok')} ${esc(v.name)}</small><span class="espace"></span><button type="button" class="btn petit" data-tester>🔊 ${t('voix.tester')}</button></div>`
      : `<div class="conseil">🔇 <b>${t('voix.absente')}</b><ul style="margin:6px 0 0;padding-left:1.1em">${t('voix.solutions').map((s) => `<li>${s}</li>`).join('')}</ul></div>`;
    $('[data-tester]', cible)?.addEventListener('click', () => parler(t('voix.essai')));
  });
}
function arreterVoix() {
  parole++;
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (dictee.rec) { try { dictee.rec.stop(); } catch { /* déjà arrêtée */ } }
  clearInterval(chronoId);
  clearTimeout(frappeId);
}
const dictee = { rec: null };
function basculerDictee(zone, bouton) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast(t('dictNon')); return; }
  if (dictee.rec) { dictee.rec.stop(); return; }
  const rec = new SR();
  rec.lang = { fr: 'fr-CA', en: 'en-CA', vi: 'vi-VN' }[lang];
  rec.continuous = true; rec.interimResults = true;
  const base = zone.value ? zone.value.trimEnd() + ' ' : '';
  let final = '';
  rec.onresult = (e) => {
    let inter = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) final += e.results[i][0].transcript + ' '; else inter += e.results[i][0].transcript;
    }
    zone.value = base + final + inter;
    zone.dispatchEvent(new Event('input'));
  };
  rec.onend = () => { dictee.rec = null; bouton.classList.remove('actif'); bouton.innerHTML = `🎤 ${t('dicter')}`; };
  rec.onerror = () => rec.onend();
  rec.start();
  dictee.rec = rec;
  bouton.classList.add('actif'); bouton.innerHTML = `⏹ ${t('arreter')}`;
}

// ---------- Analyse d'une réponse ----------
const MARQUEURS = {
  fr: {
    situation: /\b(quand|lorsque|lors d|dans mon (emploi|poste|stage|ancien|dernier)|chez \w+|a l'epoque|une fois|l'an dernier|l'annee derniere|pendant|au cours|par exemple|il y a)\b/,
    action: /\b(j'ai|j ai|je me suis|je suis alle|j'avais decide|je l'ai|je les ai|je lui ai)\b/,
    resultat: /(resultat|ce qui a permis|grace a|finalement|au final|a la fin|ainsi|reussi|augmente|reduit|ameliore|appris|depuis|%)/,
    nous: /\b(nous|on)\b/g, je: /\b(je|j'|moi)\b/g,
    tics: ['euh', 'bah', 'ben', 'tse', 'du coup', 'genre,', 'en fait en fait'],
    negatif: /\b(deteste|nul|nulle|incompetent|incompetente|stupide|horrible|idiot|pourri)\b/,
  },
  en: {
    situation: /\b(when|while|at my|in my (last|previous|current|job|role|internship)|once|last year|during|one time|for example|for instance|ago)\b/,
    action: /\bi (\w+ed|did|made|took|led|built|set|spoke|went|wrote|ran|found|got|gave|told|brought|sent|chose|began|kept|met|sat|put|drew)\b|\bi've\b/,
    resultat: /(result|which led|thanks to|finally|in the end|managed to|increased|reduced|improved|learned|learnt|since then|so that|%)/,
    nous: /\b(we|us|our)\b/g, je: /\b(i|me|my)\b/g,
    tics: ['um', 'uh', 'erm', 'basically', 'you know', 'kind of', 'sort of', 'literally'],
    negatif: /\b(hate|hated|stupid|incompetent|terrible boss|idiot|useless|awful)\b/,
  },
  vi: {
    situation: /(khi |luc do|hoi do|mot lan|nam ngoai|nam truoc|trong thoi gian|tai cong ty|o cong ty|vi du|truoc day|cach day)/,
    action: /(toi da|minh da|em da|toi quyet dinh|toi de xuat|toi lien he|toi to chuc|toi bat dau|toi tim|toi goi|toi hoi)/,
    resultat: /(ket qua|nho do|nho vay|vi vay|cuoi cung|thanh cong|tang|giam|cai thien|hoc duoc|bai hoc|tu do|%)/,
    nous: /(chung toi|chung minh|chung em)/g, je: /(toi|minh|em)/g,
    tics: ['ừm', 'ờ ', 'kiểu như', 'thì là', 'nói chung là'],
    negatif: /(ghet|ngu ngoc|te hai|kem coi|vo dung)/,
  },
};
function analyser(texte, estCloture) {
  const m = MARQUEURS[lang];
  const brut = texte.trim();
  const norm = ' ' + sansAccents(brut) + ' ';
  const nbMots = brut ? brut.split(/\s+/).length : 0;
  const f = lang === 'vi' ? 1.5 : 1;
  const rem = [];
  if (!brut) return { note: 0, nbMots: 0, crit: { longueur: 0, structure: 0, concret: 0, clarte: 0 }, rem: [['⚪', t('fb.vide')]] };

  let longueur;
  if (nbMots < 15 * f) { longueur = 25; rem.push(['🔴', t('fb.tropCourt')]); }
  else if (nbMots < 40 * f) { longueur = 60; rem.push(['🟠', t('fb.court')]); }
  else if (nbMots <= 260 * f) { longueur = 100; rem.push(['🟢', t('fb.bien')]); }
  else { longueur = 65; rem.push(['🟠', t('fb.long')]); }

  let clarte = 100;
  const bas = ' ' + brut.toLowerCase().replace(/[’']/g, "'") + ' ';
  const tics = m.tics.filter((x) => (lang === 'vi' ? bas : sansAccents(bas)).includes(lang === 'vi' ? x : ' ' + x));
  if (tics.length) { clarte -= 18 * tics.length; rem.push(['🟠', t('fb.tics')(tics.map((x) => '« ' + x.trim().replace(',', '') + ' »').join(', '))]); }
  if (m.negatif.test(norm)) { clarte -= 30; rem.push(['🔴', t('fb.negatif')]); }
  const phrases = brut.split(/[.!?…]+/).filter((x) => x.trim()).length || 1;
  if (nbMots / phrases > 45 * f) clarte -= 15;
  clarte = Math.max(10, clarte);

  if (estCloture) {
    const aQuestion = /\?/.test(brut) || /\b(quel|quelle|comment|pourquoi|est-ce|what|how|which|could|nhu the nao|gi|nao|khong)\b/.test(norm);
    rem.push(aQuestion ? ['🟢', t('fb.question')] : ['🟠', t('fb.pasQuestion')]);
    const struct = aQuestion ? 100 : 35;
    const crit = { longueur: Math.max(longueur, nbMots >= 12 ? 90 : longueur), structure: struct, concret: aQuestion ? 90 : 40, clarte };
    return { note: Math.round(crit.longueur * 0.2 + crit.structure * 0.4 + crit.concret * 0.2 + crit.clarte * 0.2), nbMots, crit, rem };
  }

  const parts = { situation: m.situation.test(norm), action: m.action.test(norm), resultat: m.resultat.test(norm) };
  const nb = Object.values(parts).filter(Boolean).length;
  let structure = [20, 50, 78, 100][nb];
  if (nb === 3) rem.push(['🟢', t('fb.star')]);
  else rem.push(['🟠', t('fb.starManque')(Object.keys(parts).filter((k) => !parts[k]).map((k) => t('fb.parts.' + k)).join(', '))]);
  const nNous = (norm.match(m.nous) || []).length;
  const nJe = (norm.match(m.je) || []).length - (lang === 'vi' ? nNous : 0);
  if (nNous >= 3 && nNous > nJe) { structure -= 15; rem.push(['🟠', t('fb.nous')]); }

  const chiffres = /\d/.test(brut);
  const exemple = parts.situation;
  const concret = (chiffres ? 50 : 10) + (exemple ? 50 : 15);
  rem.push(chiffres ? ['🟢', t('fb.chiffres')] : ['🟠', t('fb.pasChiffres')]);
  rem.push(exemple ? ['🟢', t('fb.exemple')] : ['🟠', t('fb.pasExemple')]);

  const crit = { longueur, structure: Math.max(10, structure), concret: Math.min(100, concret), clarte };
  const note = Math.round(crit.longueur * 0.25 + crit.structure * 0.3 + crit.concret * 0.25 + crit.clarte * 0.2);
  rem.sort((a, b) => (a[0] === '🟢') - (b[0] === '🟢'));
  return { note, nbMots, crit, rem };
}

// ---------- Salle d'entretien ----------
let chronoId = null, frappeId = null;
function nouvelleSim(s, recruteurs, questions, pratique) {
  const opts = lire('options', { voix: false, chrono: true, indices: true });
  return { s, recruteurs, questions, i: 0, reps: [], phase: 'question', opts, pratique, debutQ: Date.now() };
}
function pageSalle(id) {
  const s = scenario(id);
  if (!s) { location.hash = '#/scenarios'; return; }
  if (!sim || sim.s?.id !== id || sim.pratique) {
    const r = recruteursDe(s);
    const ouv = OUVERTURES[Math.floor(Math.random() * OUVERTURES.length)];
    const qs = [ouv, ...s.q, CLOTURE].map((x, i, arr) => ({ ...x, parleur: i === arr.length - 1 ? 0 : i % r.length, cloture: i === arr.length - 1 }));
    sim = nouvelleSim(s, r, qs, false);
  }
  dessinerSalle();
}
function pagePratique(qid) {
  const q = QUESTIONS.find((x) => x.id === qid);
  if (!q) { location.hash = '#/questions'; return; }
  if (!sim || sim.pratique !== qid) {
    const coach = creerRecruteur('coach-entrevo', 'debut', 0);
    coach.role = L(UI.fr.pratiqueRecruteur, UI.en.pratiqueRecruteur, UI.vi.pratiqueRecruteur);
    const conseil = L(...['fr', 'en', 'vi'].map((lg) => q.guide.map((g) => g[lg]).join(' ')));
    sim = nouvelleSim({ id: 'pratique-' + qid, d: 'debut', poste: L(UI.fr.pratiqueTitre, UI.en.pratiqueTitre, UI.vi.pratiqueTitre), niveau: 'debutant', type: 'mixte' },
      [coach], [{ q: q.q, c: conseil, parleur: 0, cloture: q.id === 'vos-questions' }], qid);
  }
  dessinerSalle();
}

function dessinerSalle() {
  const { s, recruteurs, questions, i } = sim;
  const q = questions[i];
  const total = questions.length;
  const dernier = i === total - 1;
  const rep = sim.reps[i];
  main.innerHTML = `<div class="page salle" style="--c:${domaine(s.d).couleur}">
    <div class="salle-gauche">
      <div class="barre-salle">
        <b>${esc(tr(s.poste))}</b>
        <span class="actions">${sim.opts.chrono ? '<span class="chrono" id="chrono">0:00</span>' : ''}<button class="btn petit" id="quitter">✕ ${t('quitter')}</button></span>
      </div>
      <div class="progression">${questions.map((_, k) => `<span class="${k < i || (k === i && rep) ? 'fait' : k === i ? 'encours' : ''}"></span>`).join('')}</div>
      <div class="scene verre" style="padding:0;overflow:hidden">${dessinerScene(s.d, recruteurs)}</div>
      <div class="bulle verre" aria-live="polite"><span class="qui">${esc(recruteurs[q.parleur].nom)} · ${t('question')} ${i + 1} ${t('sur')} ${total}</span><span class="reaction" id="reaction"></span><span id="texte-q"></span></div>
    </div>
    <div id="droite" style="display:grid;gap:14px"></div>
  </div>`;
  $('#quitter').addEventListener('click', () => {
    if (sim.reps.length === 0 || confirm(t('quitterOk'))) { arreterVoix(); const p = sim.pratique; sim = null; location.hash = p ? '#/questions/' + p : '#/scenario/' + s.id; }
  });
  if (rep) { afficherAnalyse(true); $('#texte-q').textContent = tr(q.q); return; }

  // Le recruteur parle
  const intro = i === 0 ? (sim.pratique ? '' : t('bonjour')(recruteurs[q.parleur].nom, tr(s.poste))) : t('reactions')[Math.floor(Math.random() * t('reactions').length)];
  $('#reaction').textContent = intro;
  const personne = $$('.scene-svg .personne')[q.parleur];
  $$('.scene-svg .personne').forEach((p, k) => p.classList.toggle('ecoute', k !== q.parleur));
  const texte = tr(q.q);
  const cible = $('#texte-q');
  cible.classList.add('curseur');
  personne?.classList.add('parle');
  let n = 0;
  const frappe = () => {
    n += 2; cible.textContent = texte.slice(0, n);
    if (n < texte.length) frappeId = setTimeout(frappe, 22);
    else { cible.classList.remove('curseur'); if (!sim.opts.voix) personne?.classList.remove('parle'); }
  };
  frappe();
  if (sim.opts.voix) parler((intro ? intro + ' ' : '') + texte, () => personne?.classList.remove('parle'));

  $('#droite').innerHTML = `
    <div id="etat-voix-salle"></div>
    ${sim.opts.indices ? `<div class="conseil">💡 <b>${t('indice')}</b>${esc(tr(q.c))}</div>` : ''}
    <div class="zone-reponse verre">
      <label for="reponse">✍️ ${t('taReponse')}</label>
      <textarea id="reponse" placeholder="${t('reponsePh')}"></textarea>
      <div class="actions">
        <button class="btn petit dictee" id="dicter">🎤 ${t('dicter')}</button>
        <button class="btn petit" id="ecouter">🔊 ${t('ecouter')}</button>
        ${sim.opts.indices ? '' : `<button class="btn petit" id="voir-indice">💡 ${t('indice')}</button>`}
        <span class="espace"></span><span class="compteur" id="compteur">0 ${t('mots')}</span>
      </div>
      <div class="actions"><button class="btn" id="passer">${t('passer')} ⏭</button><span class="espace"></span><button class="btn primaire" id="envoyer">${t('repondre')} ➤</button></div>
    </div>`;
  if (sim.opts.voix) voixPrete.then(() => { if (!voixPour(lang)) etatVoix($('#etat-voix-salle')); });
  const zone = $('#reponse');
  const brouillon = sim.brouillon?.[i];
  if (brouillon) zone.value = brouillon;
  const majCompte = () => {
    $('#compteur').textContent = `${zone.value.trim() ? zone.value.trim().split(/\s+/).length : 0} ${t('mots')}`;
    (sim.brouillon ||= {})[i] = zone.value;
  };
  zone.addEventListener('input', majCompte); majCompte();
  zone.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) $('#envoyer').click(); });
  setTimeout(() => zone.focus({ preventScroll: true }), 50);
  $('#dicter').addEventListener('click', (e) => basculerDictee(zone, e.currentTarget));
  $('#ecouter').addEventListener('click', () => { personne?.classList.add('parle'); parler(texte, () => personne?.classList.remove('parle')); });
  $('#voir-indice')?.addEventListener('click', (e) => { e.currentTarget.outerHTML = `<div class="conseil" style="flex-basis:100%">💡 ${esc(tr(q.c))}</div>`; });
  const valider = (vide) => {
    arreterVoix(); personne?.classList.remove('parle');
    const txt = vide ? '' : zone.value;
    sim.reps[i] = { texte: txt, ...analyser(txt, q.cloture), temps: Math.round((Date.now() - sim.debutQ) / 1000), etoiles: 0 };
    dessinerSalle();
  };
  $('#envoyer').addEventListener('click', () => valider(false));
  $('#passer').addEventListener('click', () => valider(true));
  sim.debutQ = sim.debutQ && sim.chronoQ === i ? sim.debutQ : Date.now();
  sim.chronoQ = i;
  if (sim.opts.chrono) {
    const ch = $('#chrono');
    const maj = () => { const sec = Math.round((Date.now() - sim.debutQ) / 1000); ch.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; ch.classList.toggle('alerte', sec > 120); };
    maj(); chronoId = setInterval(maj, 1000);
  }
}

function afficherAnalyse() {
  const { i, questions } = sim;
  const r = sim.reps[i];
  const q = questions[i];
  const dernier = i === questions.length - 1;
  const p = $$('.scene-svg .personne')[q.parleur];
  $$('.scene-svg .personne').forEach((x) => x.classList.add('ecoute'));
  $('#reaction').textContent = '';
  $('#droite').innerHTML = `
    <div class="analyse verre">
      <h3><span>📈 ${t('analyse')}</span><span class="note-rond" style="--v:${r.note};--col:${couleurNote(r.note)}"><span>${r.note}</span></span></h3>
      <div class="criteres">${Object.entries(r.crit).map(([k, v]) => `<div class="critere"><small><span>${t('crit.' + k)}</span><span>${v}</span></small><div class="jauge"><i style="width:${v}%;--col:${couleurNote(v)}"></i></div></div>`).join('')}</div>
      <ul class="remarques">${r.rem.map(([ic, txt]) => `<li><span>${ic}</span><span>${esc(txt)}</span></li>`).join('')}</ul>
      <div class="conseil">💡 <b>${t('indice')}</b>${esc(tr(q.c))}</div>
      ${r.texte ? `<details><summary style="cursor:pointer;color:var(--doux)">${t('taReponse')} · ${r.nbMots} ${t('mots')} · ${Math.floor(r.temps / 60)}:${String(r.temps % 60).padStart(2, '0')}</summary><p style="white-space:pre-wrap">${esc(r.texte)}</p></details>` : ''}
      <div class="actions"><span>${t('autoEval')}</span><span class="etoiles" id="etoiles">${[1, 2, 3, 4, 5].map((n) => `<button data-n="${n}" class="${n <= r.etoiles ? 'on' : ''}" aria-label="${n}/5">⭐</button>`).join('')}</span></div>
      <div class="actions"><span class="espace"></span><button class="btn primaire" id="suite">${dernier ? '🏁 ' + t('terminer') : t('suivante') + ' →'}</button></div>
    </div>`;
  $('#etoiles').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    r.etoiles = +b.dataset.n;
    $$('#etoiles button').forEach((x) => x.classList.toggle('on', +x.dataset.n <= r.etoiles));
  });
  $('#suite').addEventListener('click', () => {
    if (dernier) { terminerSim(); return; }
    sim.i++; sim.debutQ = Date.now(); sim.chronoQ = sim.i; dessinerSalle(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  if (p && sim.opts.voix) { /* rien : le recruteur écoute */ }
}

function terminerSim() {
  const { s, reps, questions, recruteurs } = sim;
  const moy = (k) => Math.round(reps.reduce((a, r) => a + r.crit[k], 0) / reps.length);
  const entree = {
    id: Date.now().toString(36),
    date: new Date().toISOString(),
    scenario: sim.pratique ? null : s.id,
    pratique: sim.pratique || null,
    d: s.d,
    poste: s.poste,
    recruteur: recruteurs[0],
    lang,
    score: Math.round(reps.reduce((a, r) => a + r.note, 0) / reps.length),
    crit: { longueur: moy('longueur'), structure: moy('structure'), concret: moy('concret'), clarte: moy('clarte') },
    reps: reps.map((r, k) => ({ q: questions[k].q, c: questions[k].c, texte: r.texte, note: r.note, etoiles: r.etoiles, rem: r.rem })),
  };
  const histo = lire('historique', []);
  histo.unshift(entree);
  ecrire('historique', histo.slice(0, 40));
  sim = null;
  location.hash = '#/bilan/' + entree.id;
}

// ---------- Bilan ----------
function pageBilan(id) {
  const histo = lire('historique', []);
  const b = histo.find((h) => h.id === id) || histo[0];
  if (!b) { location.hash = '#/scenarios'; return; }
  const mention = t('mentions').find(([min]) => b.score >= min)[1];
  const tri = Object.entries(b.crit).sort((a, c) => c[1] - a[1]);
  const forts = tri.filter(([, v]) => v >= 70).slice(0, 3);
  const faibles = tri.filter(([, v]) => v < 70).reverse().slice(0, 3);
  const d = domaine(b.d);
  const rejouer = b.pratique ? '#/pratique/' + b.pratique : '#/scenario/' + b.scenario;
  main.innerHTML = `<div class="page" style="--c:${d.couleur}">
    <section class="bilan-tete verre">
      <div class="gros-score" style="--v:${b.score}"><div><span>${b.score}</span><small>/ 100</small></div></div>
      <div>
        <p class="puce couleur" style="--c:${d.couleur}">${d.icone} ${esc(tr(d.nom))}</p>
        <h1 style="margin-top:8px">${t('bilan')} — ${esc(mention)}</h1>
        <p style="color:var(--doux)">${t('bilanTexte')(esc(tr(b.poste)))} · ${new Date(b.date).toLocaleDateString(lang === 'vi' ? 'vi-VN' : lang === 'en' ? 'en-CA' : 'fr-CA', { dateStyle: 'long' })}</p>
        <div class="criteres" style="max-width:520px">${Object.entries(b.crit).map(([k, v]) => `<div class="critere"><small><span>${t('crit.' + k)}</span><span>${v}</span></small><div class="jauge"><i style="width:${v}%;--col:${couleurNote(v)}"></i></div></div>`).join('')}</div>
        <div class="actions no-print" style="margin-top:16px"><a class="btn primaire" href="${rejouer}">🔁 ${t('recommencer')}</a><a class="btn" href="#/scenarios">🎭 ${t('autreScenario')}</a><button class="btn" onclick="print()">🖨️ ${t('imprimer')}</button></div>
      </div>
    </section>
    <div class="colonnes">
      <div class="bloc verre"><h2>💪 ${t('forces')}</h2><ul>${(forts.length ? forts : [tri[0]]).map(([k]) => `<li>${t('ptsForts.' + k)}</li>`).join('')}</ul></div>
      <div class="bloc verre"><h2>🎯 ${t('ameliorer')}</h2><ul>${(faibles.length ? faibles : [tri[tri.length - 1]]).map(([k]) => `<li>${t('ptsAmeliorer.' + k)}</li>`).join('')}</ul></div>
    </div>
    <div class="section-titre"><h2>${t('detail')}</h2></div>
    ${b.reps.map((r, k) => `<details class="detail-q verre" ${k === 0 ? 'open' : ''}>
      <summary><span class="mini-note" style="background:${couleurNote(r.note)}">${r.note}</span><span class="q">${k + 1}. ${esc(tr(r.q))}</span>${r.etoiles ? `<span>${'⭐'.repeat(r.etoiles)}</span>` : ''}</summary>
      ${r.texte ? `<div class="rep">${esc(r.texte)}</div>` : ''}
      <ul class="remarques">${r.rem.map(([ic, txt]) => `<li><span>${ic}</span><span>${esc(txt)}</span></li>`).join('')}</ul>
      <div class="conseil" style="margin-top:10px">💡 ${esc(tr(r.c))}</div>
    </details>`).join('')}
  </div>`;
}

// ---------- Questions fréquentes ----------
let qfCat = '';
function pageQuestions(ouvrir) {
  const couleursCat = { classiques: '#6366f1', comportement: '#14b8a6', pieges: '#ef4444', conditions: '#f59e0b', fin: '#ec4899' };
  main.innerHTML = `<div class="page">
    <section class="entete-page verre"><h1>${t('qfTitre')}</h1><p>${t('qfTexte')}</p>
      <label class="champ-filtre" style="margin-top:14px">🔍<input type="search" id="qf-texte" placeholder="${t('chercherPh')}"></label>
      <div class="qf-onglets"><button class="filtre" data-cat="">${t('tous')}</button>${Object.keys(couleursCat).map((c) => `<button class="filtre" data-cat="${c}" style="--c:${couleursCat[c]}">${t('qfCats.' + c)}</button>`).join('')}
      <a class="filtre" href="#/questions/guides" style="text-decoration:none">📘 ${t('guides')}</a></div>
    </section>
    <div class="qf-liste" id="qf-liste"></div>
    <div class="section-titre" id="guides"><h2>📘 ${t('guides')}</h2></div>
    <div class="guides">${GUIDES.map((g) => `<article class="guide verre" id="guide-${g.id}"><h3><span>${g.icone}</span>${esc(tr(g.titre))}</h3><p>${esc(tr(g.texte))}</p><ul>${g.points.map((p) => `<li>${esc(tr(p))}</li>`).join('')}</ul></article>`).join('')}</div>
  </div>`;
  const afficher = () => {
    const mots = sansAccents($('#qf-texte').value).split(/\s+/).filter(Boolean);
    const liste = QUESTIONS.filter((q) => (!qfCat || q.cat === qfCat) && mots.every((m) => sansAccents([tr(q.q), tr(q.pourquoi), tr(q.exemple), q.q.fr, q.q.en, q.q.vi].join(' ')).includes(m)));
    $('#qf-liste').innerHTML = liste.map((q) => `<details class="qf verre" id="q-${q.id}" style="--c:${couleursCat[q.cat]}" ${q.id === ouvrir ? 'open' : ''}>
      <summary><span class="num">${QUESTIONS.indexOf(q) + 1}</span><span>${esc(tr(q.q))}<br><small style="color:var(--doux);font-weight:500">${t('qfCats.' + q.cat)}</small></span><span class="fl">▾</span></summary>
      <div class="qf-corps">
        <div><h4>🧐 ${t('pourquoi')}</h4>${esc(tr(q.pourquoi))}</div>
        <div><h4>🧭 ${t('commentRep')}</h4><ol>${q.guide.map((g) => `<li>${esc(tr(g))}</li>`).join('')}</ol></div>
        <div class="eviter"><h4>🚫 ${t('aEviter')}</h4>${esc(tr(q.eviter))}</div>
        <div class="exemple"><h4>💬 ${t('exemple')}</h4>${esc(tr(q.exemple))}</div>
        <div class="pied-qf"><a class="btn primaire petit" href="#/pratique/${q.id}">🎙️ ${t('sEntrainer')}</a></div>
      </div></details>`).join('') || `<div class="vide verre">${t('aucun')}</div>`;
    $$('.qf-onglets [data-cat]').forEach((b) => b.classList.toggle('actif', b.dataset.cat === qfCat));
  };
  $('#qf-texte').addEventListener('input', afficher);
  $$('.qf-onglets [data-cat]').forEach((b) => b.addEventListener('click', () => { qfCat = b.dataset.cat; afficher(); }));
  if (ouvrir && ouvrir !== 'guides' && QUESTIONS.find((q) => q.id === ouvrir && qfCat && q.cat !== qfCat)) qfCat = '';
  afficher();
  if (ouvrir) {
    const cible = ouvrir === 'guides' ? $('#guides') : ouvrir.startsWith('guide-') ? $('#' + ouvrir) : $('#q-' + ouvrir);
    if (cible) setTimeout(() => cible.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
}

// ---------- Parcours ----------
function ligneHisto(h) {
  const d = domaine(h.d);
  return `${h.recruteur ? avatarSVG(h.recruteur, 44) : `<span>${d.icone}</span>`}
    <div><b>${esc(tr(h.poste))}</b><small>${d.icone} ${esc(tr(d.nom))} · ${new Date(h.date).toLocaleString(lang === 'vi' ? 'vi-VN' : lang === 'en' ? 'en-CA' : 'fr-CA', { dateStyle: 'medium', timeStyle: 'short' })} · ${LANGUES[h.lang]?.court || ''}</small></div>
    <span class="mini-note" style="background:${couleurNote(h.score)}">${h.score}</span><span class="btn petit">${t('revoir')} →</span>`;
}
function pageParcours() {
  const histo = lire('historique', []);
  const scores = histo.map((h) => h.score);
  const moy = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const pts = [...scores].reverse().slice(-20);
  const graphe = pts.length > 1 ? (() => {
    const w = 600, h = 160, pas = w / (pts.length - 1);
    const coords = pts.map((s, i) => [i * pas, h - 10 - (s / 100) * (h - 20)]);
    return `<svg viewBox="-10 0 ${w + 20} ${h}" preserveAspectRatio="none"><defs><linearGradient id="gg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".35"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
      ${[25, 50, 75].map((v) => `<line x1="0" x2="${w}" y1="${h - 10 - (v / 100) * (h - 20)}" y2="${h - 10 - (v / 100) * (h - 20)}" stroke="var(--ligne)"/>`).join('')}
      <path d="M${coords.map((c) => c.join(' ')).join(' L')} L${w} ${h} L0 ${h} Z" fill="url(#gg)"/>
      <path d="M${coords.map((c) => c.join(' ')).join(' L')}" fill="none" stroke="var(--accent)" stroke-width="3" vector-effect="non-scaling-stroke"/>
      ${coords.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="var(--accent2)"/>`).join('')}</svg>`;
  })() : '';
  main.innerHTML = `<div class="page">
    <section class="entete-page verre"><h1>${t('paTitre')}</h1><p>${t('paTexte')}</p></section>
    ${histo.length ? `<div class="stats" style="grid-template-columns:repeat(3,1fr)">
      <div class="stat verre"><b>${histo.length}</b><span>${t('paNb')}</span></div>
      <div class="stat verre"><b>${moy}</b><span>${t('paMoyenne')}</span></div>
      <div class="stat verre"><b>${Math.max(...scores)}</b><span>${t('paMeilleur')}</span></div></div>
      ${graphe ? `<div class="graphe verre">${graphe}</div>` : ''}
      <div class="histo">${histo.map((h) => `<a class="histo-ligne verre" href="#/bilan/${h.id}" style="text-decoration:none;color:inherit">${ligneHisto(h)}</a>`).join('')}</div>
      <p style="text-align:center;margin-top:20px"><button class="btn petit" id="effacer-histo">🗑️ ${t('paEffacer')}</button></p>`
    : `<div class="vide verre">🌱 ${t('paVide')}<p><a class="btn primaire" href="#/scenarios">${t('heroGo')}</a></p></div>`}
  </div>`;
  $('#effacer-histo')?.addEventListener('click', () => { if (confirm(t('paEffacerOk'))) { ecrire('historique', []); pageParcours(); } });
}

// ---------- Recherche globale ----------
let index = null;
function construireIndex() {
  const items = [];
  SCENARIOS.forEach((s) => {
    const d = domaine(s.d);
    items.push({ g: 'rcScenarios', titre: tr(s.poste), sous: `${tr(d.nom)} · ${t('niveaux.' + s.niveau)} · ${t('types.' + s.type)}`, lien: '#/scenario/' + s.id, ic: d.icone, c: d.couleur,
      texte: [tr(s.poste), s.poste.fr, s.poste.en, s.poste.vi, tr(d.nom), tr(s.contexte), t('niveaux.' + s.niveau), t('types.' + s.type), ...s.q.map((x) => tr(x.q))].join(' ') });
  });
  QUESTIONS.forEach((q) => items.push({ g: 'rcQuestions', titre: tr(q.q), sous: t('qfCats.' + q.cat), lien: '#/questions/' + q.id, ic: '❓', c: '#14b8a6',
    texte: [tr(q.q), q.q.fr, q.q.en, q.q.vi, tr(q.pourquoi), t('qfCats.' + q.cat)].join(' ') }));
  GUIDES.forEach((g) => items.push({ g: 'rcGuides', titre: tr(g.titre), sous: tr(g.texte), lien: '#/questions/guide-' + g.id, ic: g.icone, c: '#8b5cf6',
    texte: [tr(g.titre), tr(g.texte), ...g.points.map(tr)].join(' ') }));
  GUIDES_DOCS.forEach((g) => items.push({ g: 'rcAtelier', titre: tr(g.titre), sous: t('atOnglets').redaction, lien: '#/atelier/redaction/' + g.id, ic: g.icone, c: '#ec4899',
    texte: [tr(g.titre), g.titre.fr, g.titre.en, g.titre.vi, tr(g.quand), tr(CATS_DOCS[g.cat]), ...g.conseils.map(tr)].join(' ') }));
  Object.entries(t('atOnglets')).forEach(([k, v]) => items.push({ g: 'rcAtelier', titre: v, sous: t('atTitre'), lien: '#/atelier/' + k, ic: '📝', c: '#ec4899',
    texte: [v, t('atTitre'), 'cv curriculum resume lettre letter thư', k].join(' ') }));
  items.forEach((x) => { x.n = sansAccents(x.texte); x.nt = sansAccents(x.titre); });
  return items;
}
function surligner(txt, mots) {
  let h = esc(txt);
  if (!mots.length) return h;
  const nt = sansAccents(txt);
  const zones = [];
  mots.forEach((m) => { let p = nt.indexOf(m); while (p >= 0 && m) { zones.push([p, p + m.length]); p = nt.indexOf(m, p + m.length); } });
  if (!zones.length || nt.length !== txt.length) return h;
  zones.sort((a, b) => a[0] - b[0]);
  let out = '', pos = 0;
  zones.forEach(([a, b]) => { if (a < pos) return; out += esc(txt.slice(pos, a)) + '<mark>' + esc(txt.slice(a, b)) + '</mark>'; pos = b; });
  return out + esc(txt.slice(pos));
}
let selRes = 0;
function chercher() {
  index ||= construireIndex();
  const mots = sansAccents($('#recherche-champ').value).split(/\s+/).filter(Boolean);
  const res = (mots.length ? index.filter((x) => mots.every((m) => x.n.includes(m))).map((x) => ({ x, s: mots.reduce((a, m) => a + (x.nt.includes(m) ? 3 : 1), 0) })).sort((a, b) => b.s - a.s).map((r) => r.x)
    : index.filter((x) => x.g === 'rcQuestions').slice(0, 5).concat(index.filter((x) => x.g === 'rcAtelier').slice(0, 2))).slice(0, 30);
  selRes = 0;
  const groupes = ['rcScenarios', 'rcQuestions', 'rcGuides', 'rcAtelier'];
  let k = 0;
  $('#recherche-res').innerHTML = res.length ? groupes.filter((g) => res.some((r) => r.g === g)).map((g) => `<h4>${t(g)}</h4>` + res.filter((r) => r.g === g).map((r) =>
    `<a class="res" role="option" data-k="${k++}" href="${r.lien}" style="--c:${r.c}"><span class="ic">${r.ic}</span><span><b>${surligner(r.titre, mots)}</b><small>${esc(r.sous)}</small></span></a>`).join('')).join('')
    : `<div class="vide">${t('rcVide')}</div>`;
  majSel();
}
function majSel() { $$('#recherche-res .res').forEach((r) => r.classList.toggle('sel', +r.dataset.k === selRes)); $('#recherche-res .res.sel')?.scrollIntoView({ block: 'nearest' }); }
function ouvrirRecherche() { const d = $('#recherche'); if (!d.open) { d.showModal(); $('#recherche-champ').value = ''; chercher(); $('#recherche-champ').focus(); } }
$('[data-ouvrir-recherche]').addEventListener('click', ouvrirRecherche);
$('[data-fermer-recherche]').addEventListener('click', () => $('#recherche').close());
$('#recherche').addEventListener('click', (e) => { if (e.target === e.currentTarget || e.target.closest('.res')) $('#recherche').close(); });
$('#recherche-champ').addEventListener('input', chercher);
$('#recherche-champ').addEventListener('keydown', (e) => {
  const n = $$('#recherche-res .res').length;
  if (e.key === 'ArrowDown') { e.preventDefault(); selRes = Math.min(n - 1, selRes + 1); majSel(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); selRes = Math.max(0, selRes - 1); majSel(); }
  if (e.key === 'Enter') { const r = $('#recherche-res .res.sel'); if (r) { location.hash = r.getAttribute('href'); $('#recherche').close(); } }
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ouvrirRecherche(); }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) { e.preventDefault(); ouvrirRecherche(); }
});

// ---------- Démarrage ----------
appliquerLangue();
router();
