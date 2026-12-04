// =====================================================================
//  Entrevo — Atelier : CV, lettre de présentation, vérification du CV,
//  papiers à préparer et conseils. Tout est gardé dans le navigateur.
// =====================================================================

const TITRES_CV = {
  fr: { profil: 'Profil', experiences: 'Expérience professionnelle', formation: 'Formation', competences: 'Compétences', langues: 'Langues', interets: 'Intérêts et bénévolat', contact: 'Coordonnées' },
  en: { profil: 'Profile', experiences: 'Work experience', formation: 'Education', competences: 'Skills', langues: 'Languages', interets: 'Interests & volunteering', contact: 'Contact' },
  vi: { profil: 'Giới thiệu', experiences: 'Kinh nghiệm làm việc', formation: 'Học vấn', competences: 'Kỹ năng', langues: 'Ngoại ngữ', interets: 'Sở thích và hoạt động tình nguyện', contact: 'Liên hệ' },
};
const COULEURS_CV = ['#6366f1', '#0ea5e9', '#14b8a6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#334155'];

const EXEMPLES_CV = {
  fr: {
    nom: 'Linh Tran', titre: 'Préposée au service à la clientèle', courriel: 'linh.tran@exemple.ca', tel: '418 555-0142', ville: 'Rimouski (Québec)', lien: 'linkedin.com/in/linhtran',
    profil: 'Bilingue (français et anglais) et passionnée par le service, j’aime résoudre les problèmes des clients avec le sourire. Trois ans d’expérience en commerce de détail et en accueil touristique.',
    exps: [
      { poste: 'Caissière-conseillère', employeur: 'Épicerie du Quartier', periode: '2023 – aujourd’hui', real: 'Servi plus de 150 clients par jour sans écart de caisse\nFormé 4 nouveaux employés aux procédures\nProposé un affichage qui a réduit les questions au comptoir de 30 %' },
      { poste: 'Guide touristique (été)', employeur: 'Ville de Rimouski', periode: '2022', real: 'Accueilli 2 000 visiteurs en français et en anglais\nObtenu une note de satisfaction de 4,8/5' },
    ],
    forms: [{ diplome: 'DEC en techniques de comptabilité et de gestion', ecole: 'Cégep de Rimouski', annee: '2024' }],
    competences: 'Service à la clientèle, gestion de caisse, Excel, résolution de problèmes, travail d’équipe',
    langues: 'Français (courant), anglais (courant), vietnamien (langue maternelle)',
    interets: 'Bénévole à la banque alimentaire, course à pied, cuisine du monde',
  },
  en: {
    nom: 'Linh Tran', titre: 'Customer service representative', courriel: 'linh.tran@example.ca', tel: '418 555-0142', ville: 'Rimouski, QC', lien: 'linkedin.com/in/linhtran',
    profil: 'Bilingual (English and French) and passionate about service, I enjoy solving customers’ problems with a smile. Three years of experience in retail and tourism.',
    exps: [
      { poste: 'Cashier & sales associate', employeur: 'Neighbourhood Grocery', periode: '2023 – present', real: 'Served 150+ customers a day with zero till discrepancies\nTrained 4 new employees on procedures\nSuggested new signage that cut counter questions by 30%' },
      { poste: 'Tour guide (summer)', employeur: 'City of Rimouski', periode: '2022', real: 'Welcomed 2,000 visitors in English and French\nEarned a 4.8/5 satisfaction rating' },
    ],
    forms: [{ diplome: 'College diploma in accounting and management', ecole: 'Cégep de Rimouski', annee: '2024' }],
    competences: 'Customer service, cash handling, Excel, problem solving, teamwork',
    langues: 'English (fluent), French (fluent), Vietnamese (native)',
    interets: 'Food bank volunteer, running, world cuisine',
  },
  vi: {
    nom: 'Trần Thùy Linh', titre: 'Nhân viên chăm sóc khách hàng', courriel: 'linh.tran@vidu.vn', tel: '0901 234 567', ville: 'TP. Hồ Chí Minh', lien: 'linkedin.com/in/linhtran',
    profil: 'Thành thạo tiếng Anh và tiếng Pháp, yêu thích công việc phục vụ, luôn giải quyết vấn đề của khách hàng bằng nụ cười. Ba năm kinh nghiệm trong bán lẻ và du lịch.',
    exps: [
      { poste: 'Thu ngân kiêm tư vấn bán hàng', employeur: 'Siêu thị Khu Phố', periode: '2023 – nay', real: 'Phục vụ hơn 150 khách mỗi ngày, không sai lệch quỹ\nĐào tạo 4 nhân viên mới\nĐề xuất bảng hướng dẫn giúp giảm 30% câu hỏi tại quầy' },
      { poste: 'Hướng dẫn viên du lịch (mùa hè)', employeur: 'Công ty Du lịch Sài Gòn Xanh', periode: '2022', real: 'Đón tiếp 2.000 du khách bằng tiếng Việt và tiếng Anh\nĐạt điểm hài lòng 4,8/5' },
    ],
    forms: [{ diplome: 'Cử nhân Quản trị kinh doanh', ecole: 'Đại học Kinh tế TP.HCM', annee: '2024' }],
    competences: 'Chăm sóc khách hàng, quản lý quỹ, Excel, giải quyết vấn đề, làm việc nhóm',
    langues: 'Tiếng Việt (bản ngữ), tiếng Anh (thành thạo), tiếng Pháp (trung cấp)',
    interets: 'Tình nguyện tại ngân hàng thực phẩm, chạy bộ, ẩm thực thế giới',
  },
};
const CV_VIDE = () => ({ nom: '', titre: '', courriel: '', tel: '', ville: '', lien: '', profil: '', exps: [{ poste: '', employeur: '', periode: '', real: '' }], forms: [{ diplome: '', ecole: '', annee: '' }], competences: '', langues: '', interets: '', modele: 'moderne', couleur: COULEURS_CV[0], langueCv: null });

function pageAtelier(onglet, sous) {
  if (!UI.fr.atOnglets[onglet]) onglet = 'cv';
  main.innerHTML = `<div class="page">
    <section class="entete-page verre no-print"><h1>${t('atTitre')}</h1><p>${t('atTexte')}</p></section>
    <div class="onglets verre no-print">${Object.entries(t('atOnglets')).map(([k, v]) => `<button data-o="${k}" class="${k === onglet ? 'actif' : ''}">${{ cv: '📄', lettre: '✉️', redaction: '📚', verif: '🔎', docs: '🗂️', conseils: '💡' }[k]} ${v}</button>`).join('')}</div>
    <div id="atelier"></div>
  </div>`;
  $$('.onglets [data-o]').forEach((b) => b.addEventListener('click', () => { location.hash = '#/atelier/' + b.dataset.o; }));
  ({ cv: ongletCV, lettre: ongletLettre, redaction: ongletRedaction, verif: ongletVerif, docs: ongletDocs, conseils: ongletConseils })[onglet]($('#atelier'), sous);
}

// ---------- CV ----------
function ongletCV(zone) {
  // Premier passage : un exemple rempli, pour voir tout de suite à quoi ressemble le CV.
  const cv = Object.assign(CV_VIDE(), lire('cv', null) || { ...JSON.parse(JSON.stringify(EXEMPLES_CV[lang])), langueCv: lang });
  const c = t('cv');
  const champ = (k, lbl, type = 'text', ph = '') => `<label>${lbl}<input type="${type}" data-k="${k}" value="${esc(cv[k])}" placeholder="${esc(ph)}"></label>`;
  const zoneT = (k, lbl, ph = '') => `<label>${lbl}<textarea data-k="${k}" placeholder="${esc(ph)}">${esc(cv[k])}</textarea></label>`;
  const dessinerForm = () => {
    zone.innerHTML = `<div class="atelier-grille">
      <form class="formulaire verre" onsubmit="return false">
        <div class="reglages">
          <label>${c.modele}<select data-k="modele">${Object.entries(c.modeles).map(([k, v]) => `<option value="${k}" ${cv.modele === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
          <label>${c.langueCv}<select data-k="langueCv">${Object.entries(LANGUES).map(([k, v]) => `<option value="${k}" ${(cv.langueCv || lang) === k ? 'selected' : ''}>${v.nom}</option>`).join('')}</select></label>
          <div><span style="font-size:.85rem;font-weight:600;color:var(--doux)">${c.couleur}</span><div class="couleurs">${COULEURS_CV.map((x) => `<button type="button" data-couleur="${x}" style="--c:${x}" class="${cv.couleur === x ? 'actif' : ''}" aria-label="${x}"></button>`).join('')}</div></div>
        </div>
        <div class="actions"><button type="button" class="btn petit" id="cv-exemple">✨ ${c.exemple}</button><button type="button" class="btn petit" id="cv-vider">🗑️ ${c.vider}</button><span class="espace"></span><span class="sauve" id="sauve"></span></div>
        <fieldset><legend>👤 ${c.identite}</legend>
          ${champ('nom', c.nom)}${champ('titre', c.titrePoste)}
          <div class="deux">${champ('courriel', c.courriel, 'email')}${champ('tel', c.tel, 'tel')}</div>
          <div class="deux">${champ('ville', c.ville)}${champ('lien', c.lien)}</div>
        </fieldset>
        <fieldset><legend>✨ ${c.profil}</legend>${zoneT('profil', '', c.profilPh)}</fieldset>
        <fieldset><legend>💼 ${c.experiences}</legend>
          ${cv.exps.map((e, i) => `<div class="element"><button type="button" class="retirer" data-retirer="exps.${i}" aria-label="${c.retirer}">✕</button>
            <div class="deux"><label>${c.poste}<input data-k="exps.${i}.poste" value="${esc(e.poste)}"></label><label>${c.employeur}<input data-k="exps.${i}.employeur" value="${esc(e.employeur)}"></label></div>
            <label>${c.periode}<input data-k="exps.${i}.periode" value="${esc(e.periode)}"></label>
            <label>${c.realisations}<textarea data-k="exps.${i}.real">${esc(e.real)}</textarea></label></div>`).join('')}
          <button type="button" class="btn petit" data-ajouter="exps">＋ ${c.ajouter}</button>
        </fieldset>
        <fieldset><legend>🎓 ${c.formation}</legend>
          ${cv.forms.map((f, i) => `<div class="element"><button type="button" class="retirer" data-retirer="forms.${i}" aria-label="${c.retirer}">✕</button>
            <label>${c.diplome}<input data-k="forms.${i}.diplome" value="${esc(f.diplome)}"></label>
            <div class="deux"><label>${c.ecole}<input data-k="forms.${i}.ecole" value="${esc(f.ecole)}"></label><label>${c.annee}<input data-k="forms.${i}.annee" value="${esc(f.annee)}"></label></div></div>`).join('')}
          <button type="button" class="btn petit" data-ajouter="forms">＋ ${c.ajouter}</button>
        </fieldset>
        <fieldset><legend>🛠️ ${c.competences}</legend>${zoneT('competences', '', c.competencesPh)}</fieldset>
        <fieldset><legend>🌐 ${c.languesCv}</legend>${zoneT('langues', '', c.languesPh)}</fieldset>
        <fieldset><legend>❤️ ${c.interets}</legend>${zoneT('interets', '', c.interetsPh)}</fieldset>
      </form>
      <div class="apercu-cv-wrap"><div class="actions no-print" style="margin-bottom:10px"><b>👁️ ${c.apercu}</b><span class="espace"></span><button class="btn primaire petit" onclick="print()">🖨️ ${c.imprimer}</button></div><div id="cv-apercu"></div></div>
    </div>`;
    lier();
    apercu();
  };
  const apercu = () => { $('#cv-apercu').innerHTML = rendreCV(cv); };
  let minuterie;
  const sauver = () => { clearTimeout(minuterie); minuterie = setTimeout(() => { ecrire('cv', cv); const s = $('#sauve'); if (s) s.textContent = '✓ ' + c.sauve; }, 400); };
  const lier = () => {
    $$('[data-k]', zone).forEach((el) => el.addEventListener('input', () => {
      const ch = el.dataset.k.split('.');
      let o = cv; while (ch.length > 1) o = o[ch.shift()];
      o[ch[0]] = el.value; apercu(); sauver();
    }));
    $$('[data-couleur]', zone).forEach((b) => b.addEventListener('click', () => { cv.couleur = b.dataset.couleur; $$('[data-couleur]', zone).forEach((x) => x.classList.toggle('actif', x === b)); apercu(); sauver(); }));
    $$('[data-ajouter]', zone).forEach((b) => b.addEventListener('click', () => { const k = b.dataset.ajouter; cv[k].push(k === 'exps' ? { poste: '', employeur: '', periode: '', real: '' } : { diplome: '', ecole: '', annee: '' }); sauver(); dessinerForm(); }));
    $$('[data-retirer]', zone).forEach((b) => b.addEventListener('click', () => { const [k, i] = b.dataset.retirer.split('.'); cv[k].splice(+i, 1); sauver(); dessinerForm(); }));
    $('#cv-exemple').addEventListener('click', () => { Object.assign(cv, JSON.parse(JSON.stringify(EXEMPLES_CV[lang])), { langueCv: lang }); sauver(); dessinerForm(); });
    $('#cv-vider').addEventListener('click', () => { if (confirm(c.viderOk)) { Object.assign(cv, CV_VIDE()); sauver(); dessinerForm(); } });
  };
  dessinerForm();
}

function rendreCV(cv) {
  const T = TITRES_CV[cv.langueCv || lang];
  const liste = (txt) => txt.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
  const contact = [cv.courriel && '✉ ' + cv.courriel, cv.tel && '☎ ' + cv.tel, cv.ville && '⌂ ' + cv.ville, cv.lien && '🔗 ' + cv.lien].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join('');
  const nom = esc(cv.nom || '—');
  const exps = cv.exps.filter((e) => e.poste || e.employeur).map((e) => `<div class="exp"><div class="exp-tete">${esc(e.poste)}<span>${esc(e.periode)}</span></div><div class="exp-sous">${esc(e.employeur)}</div>
    ${e.real.trim() ? `<ul>${e.real.split('\n').filter((x) => x.trim()).map((x) => `<li>${esc(x.replace(/^[-•]\s*/, ''))}</li>`).join('')}</ul>` : ''}</div>`).join('');
  const forms = cv.forms.filter((f) => f.diplome || f.ecole).map((f) => `<div class="exp"><div class="exp-tete">${esc(f.diplome)}<span>${esc(f.annee)}</span></div><div class="exp-sous">${esc(f.ecole)}</div></div>`).join('');
  const tags = (txt) => `<div class="tags">${liste(txt).map((x) => `<span>${esc(x)}</span>`).join('')}</div>`;
  const sec = (k, html) => (html ? `<h2>${T[k]}</h2>${html}` : '');
  const style = `style="--cv:${cv.couleur}"`;
  if (cv.modele === 'classique') {
    return `<div class="cv classique" ${style}><div class="entete-cv"><h1>${nom}</h1><div class="titre">${esc(cv.titre)}</div><div class="contact">${contact}</div></div>
      ${sec('profil', cv.profil && `<p style="margin:0">${esc(cv.profil)}</p>`)}${sec('experiences', exps)}${sec('formation', forms)}
      ${sec('competences', cv.competences && tags(cv.competences))}${sec('langues', cv.langues && `<p style="margin:0">${esc(cv.langues)}</p>`)}${sec('interets', cv.interets && `<p style="margin:0">${esc(cv.interets)}</p>`)}</div>`;
  }
  if (cv.modele === 'compact') {
    return `<div class="cv compact" ${style}><div class="entete-cv"><div><h1>${nom}</h1><div class="titre">${esc(cv.titre)}</div></div><div class="contact">${contact}</div></div>
      ${sec('profil', cv.profil && `<p style="margin:0">${esc(cv.profil)}</p>`)}${sec('experiences', exps)}
      <div class="grille2"><div>${sec('formation', forms)}${sec('langues', cv.langues && `<p style="margin:0">${esc(cv.langues)}</p>`)}</div><div>${sec('competences', cv.competences && tags(cv.competences))}${sec('interets', cv.interets && `<p style="margin:0">${esc(cv.interets)}</p>`)}</div></div></div>`;
  }
  return `<div class="cv moderne" ${style}>
    <aside class="cote"><h1>${nom}</h1><div class="titre">${esc(cv.titre)}</div>
      <h2>${T.contact}</h2><div class="contact">${contact}</div>
      ${sec('competences', cv.competences && tags(cv.competences))}
      ${sec('langues', cv.langues && liste(cv.langues).map((x) => `<div>${esc(x)}</div>`).join(''))}
      ${sec('interets', cv.interets && `<p style="margin:0">${esc(cv.interets)}</p>`)}</aside>
    <div class="principal">${sec('profil', cv.profil && `<p style="margin:0">${esc(cv.profil)}</p>`)}${sec('experiences', exps)}${sec('formation', forms)}</div></div>`;
}

// ---------- Lettre ----------
// Le guide complet qui correspond à chaque type de lettre.
const GUIDE_DE_LETTRE = { emploi: 'lettre-motivation', stage: 'lettre-stage', benevolat: 'lettre-benevolat', spontanee: 'candidature-spontanee' };

// Phrases qui changent selon le type de lettre : objet, ouverture, conclusion.
const PHRASES_LETTRE = {
  fr: {
    emploi: { objet: (p) => `Candidature au poste de ${p}`, ouv: (p, e) => `Je vous présente ma candidature au poste de ${p} chez ${e}.`, lien: 'c’est exactement le type d’organisation à laquelle je souhaite contribuer', fin: (d) => `Je suis disponible ${d} et serais heureuse ou heureux de vous rencontrer pour discuter de la façon dont je peux soutenir votre équipe. Je vous remercie de l’attention portée à ma candidature.` },
    stage: { objet: (p) => `Demande de stage — ${p}`, ouv: (p, e) => `Je souhaite effectuer mon stage en ${p} chez ${e}.`, lien: 'c’est le milieu idéal pour apprendre auprès de professionnels', fin: (d) => `Le stage aurait lieu ${d}. J’aimerais y apprendre votre façon de travailler tout en étant utile à l’équipe dès les premières semaines. Je serais ravie ou ravi de vous rencontrer.` },
    benevolat: { objet: (p) => `Offre de bénévolat — ${p}`, ouv: (p, e) => `Je souhaite offrir mon temps comme bénévole (${p}) à ${e}.`, lien: 'cette cause me tient à cœur et j’aimerais y participer concrètement', fin: (d) => `Je suis disponible ${d}. J’accepte volontiers la vérification des antécédents si votre organisme la demande. Merci pour le travail que vous accomplissez dans la communauté.` },
    spontanee: { objet: (p) => `Candidature spontanée — ${p}`, ouv: (p, e) => `Sans avoir vu d’offre affichée, je vous propose mes services pour un poste de ${p} chez ${e}.`, lien: 'c’est pourquoi j’aimerais rejoindre votre équipe, maintenant ou lors d’une prochaine ouverture', fin: (d) => `Je suis disponible ${d}. Accepteriez-vous un court échange de 15 minutes dans les prochaines semaines ? Mon CV est joint.` },
  },
  en: {
    emploi: { objet: (p) => `Application for the ${p} position`, ouv: (p, e) => `I am applying for the ${p} position at ${e}.`, lien: 'this is exactly the kind of organisation I want to contribute to', fin: (d) => `I am available ${d} and would welcome the opportunity to discuss how I can support your team. Thank you for your time and consideration.` },
    stage: { objet: (p) => `Internship request — ${p}`, ouv: (p, e) => `I would like to complete my ${p} internship at ${e}.`, lien: 'it is the ideal place to learn from professionals', fin: (d) => `The internship would take place ${d}. I hope to learn how your team works while being useful from the first weeks. I would be delighted to meet you.` },
    benevolat: { objet: (p) => `Volunteer offer — ${p}`, ouv: (p, e) => `I would like to offer my time as a volunteer (${p}) at ${e}.`, lien: 'this cause matters to me and I would like to help in a concrete way', fin: (d) => `I am available ${d}. I am happy to complete a background check if your organisation requires one. Thank you for the work you do in the community.` },
    spontanee: { objet: (p) => `Unsolicited application — ${p}`, ouv: (p, e) => `Although I have not seen a posted opening, I would like to offer my services for a ${p} role at ${e}.`, lien: 'which is why I would love to join your team, now or at a future opening', fin: (d) => `I am available ${d}. Would you be open to a short 15-minute conversation in the coming weeks? My CV is attached.` },
  },
  vi: {
    emploi: { objet: (p) => `Ứng tuyển vị trí ${p}`, ouv: (p, e) => `Tôi xin gửi thư này để ứng tuyển vị trí ${p} tại ${e}.`, lien: 'đó chính là môi trường tôi mong muốn được đóng góp', fin: (d) => `Tôi có thể bắt đầu ${d} và rất mong có cơ hội trao đổi thêm về cách tôi có thể hỗ trợ đội ngũ của Quý công ty. Xin chân thành cảm ơn Quý công ty đã dành thời gian xem xét hồ sơ.` },
    stage: { objet: (p) => `Xin thực tập — ${p}`, ouv: (p, e) => `Tôi mong muốn được thực tập ngành ${p} tại ${e}.`, lien: 'đó là môi trường lý tưởng để tôi học hỏi từ những người có chuyên môn', fin: (d) => `Thời gian thực tập: ${d}. Tôi mong học được cách làm việc của đội ngũ và giúp ích ngay từ những tuần đầu. Tôi rất mong được gặp anh/chị.` },
    benevolat: { objet: (p) => `Đăng ký tình nguyện — ${p}`, ouv: (p, e) => `Tôi mong muốn được đóng góp thời gian làm tình nguyện viên (${p}) tại ${e}.`, lien: 'tôi rất quan tâm đến mục đích này và muốn góp sức một cách cụ thể', fin: (d) => `Tôi có thể tham gia ${d}. Tôi sẵn sàng thực hiện kiểm tra lý lịch nếu tổ chức yêu cầu. Xin cảm ơn những đóng góp của tổ chức cho cộng đồng.` },
    spontanee: { objet: (p) => `Ứng tuyển tự do — ${p}`, ouv: (p, e) => `Dù chưa thấy tin tuyển dụng, tôi xin được đề xuất ứng tuyển vị trí ${p} tại ${e}.`, lien: 'vì vậy tôi rất mong được gia nhập đội ngũ, ngay bây giờ hoặc khi có vị trí phù hợp', fin: (d) => `Tôi có thể bắt đầu ${d}. Anh/chị có thể dành 15 phút trao đổi trong vài tuần tới không? Tôi xin gửi kèm CV.` },
  },
};

function ecrireLettre(d, lg) {
  const cvNom = lire('cv', {}).nom || '';
  const auj = new Date().toLocaleDateString({ fr: 'fr-CA', en: 'en-CA', vi: 'vi-VN' }[lg], { dateStyle: 'long' });
  const v = (x, def) => (x && x.trim()) || def;
  const P = PHRASES_LETTRE[lg][PHRASES_LETTRE[lg][d.type] ? d.type : 'emploi'];
  if (lg === 'en') {
    const poste = v(d.poste, '[position]'), ent = v(d.entreprise, '[Organisation]');
    return `${auj}

${v(d.destinataire, 'Hiring Manager')}
${ent}

Re: ${P.objet(poste)}

Dear ${v(d.destinataire, 'Hiring Manager')},

${P.ouv(poste, ent)} ${v(d.pourquoiEux, '[What draws you to them]')} — ${P.lien}.

I would bring ${v(d.apport, '[your 2 or 3 strengths]')}. For example, ${v(d.preuve, '[a concrete example with a result]')}.

${P.fin(v(d.dispo, '[availability]'))}

Sincerely,

${v(cvNom, '[Your name]')}`;
  }
  if (lg === 'vi') {
    const poste = v(d.poste, '[vị trí]'), ent = v(d.entreprise, '[Tên tổ chức]');
    return `${auj}

Kính gửi: ${v(d.destinataire, 'Bộ phận Tuyển dụng')}
${ent}

V/v: ${P.objet(poste)}

${P.ouv(poste, ent)} ${v(d.pourquoiEux, '[Điều bạn yêu thích ở tổ chức]')} — ${P.lien}.

Tôi có thể mang đến ${v(d.apport, '[2–3 điểm mạnh]')}. Chẳng hạn, ${v(d.preuve, '[một ví dụ cụ thể có kết quả]')}.

${P.fin(v(d.dispo, '[thời gian]'))}

Trân trọng,

${v(cvNom, '[Họ và tên]')}`;
  }
  const poste = v(d.poste, '[poste]'), ent = v(d.entreprise, '[Organisation]');
  return `${auj}

${v(d.destinataire, 'Madame, Monsieur')}
${ent}

Objet : ${P.objet(poste)}

${d.destinataire ? 'Bonjour ' + d.destinataire + ',' : 'Madame, Monsieur,'}

${P.ouv(poste, ent)} ${v(d.pourquoiEux, '[Ce qui vous attire chez eux]')} : ${P.lien}.

Je vous apporterais ${v(d.apport, '[vos 2 ou 3 forces]')}. Par exemple, ${v(d.preuve, '[un exemple concret avec un résultat]')}.

${P.fin(v(d.dispo, '[disponibilité]'))}

Veuillez agréer mes salutations distinguées.

${v(cvNom, '[Votre nom]')}`;
}
function ongletLettre(zone) {
  const l = t('lettre');
  const d = lire('lettre', {});
  const type = l.types[d.type] ? d.type : 'emploi';
  const champs = [['entreprise', l.entreprise], ['poste', l.poste], ['destinataire', l.destinataire], ['pourquoiEux', l.pourquoiEux, l.pourquoiEuxPh, 1], ['apport', l.apport, l.apportPh, 1], ['preuve', l.preuve, l.preuvePh, 1], ['dispo', l.dispo, l.dispoPh]];
  zone.innerHTML = `<div class="atelier-grille">
    <form class="formulaire verre" onsubmit="return false"><p style="margin:0;color:var(--doux)">${l.intro}</p>
      <div><span style="font-size:.85rem;font-weight:600;color:var(--doux)">${l.type}</span><div class="rangee-puces" style="margin-top:6px">${Object.entries(l.types).map(([k, v]) => `<button type="button" class="filtre ${k === type ? 'actif' : ''}" data-type="${k}">${v}</button>`).join('')}</div></div>
      <a class="lien-guide" href="#/atelier/redaction/${GUIDE_DE_LETTRE[type]}">📚 ${l.voirGuide} →</a>
      ${champs.map(([k, lbl, ph = '', long]) => `<label>${lbl}${long ? `<textarea data-l="${k}" placeholder="${esc(ph)}">${esc(d[k] || '')}</textarea>` : `<input data-l="${k}" value="${esc(d[k] || '')}" placeholder="${esc(ph)}">`}</label>`).join('')}
      <button class="btn primaire" id="generer">✨ ${l.generer}</button>
    </form>
    <div class="apercu-cv-wrap"><div class="actions no-print" style="margin-bottom:10px"><span class="espace"></span><button class="btn petit" id="copier">📋 ${l.copier}</button><button class="btn primaire petit" onclick="print()">🖨️ ${t('imprimer')}</button></div>
      <div class="lettre-papier" id="lettre" contenteditable="true" spellcheck="true"></div></div>
  </div>`;
  const generer = () => { $('#lettre').textContent = ecrireLettre(d, lang); };
  $$('[data-type]', zone).forEach((b) => b.addEventListener('click', () => { d.type = b.dataset.type; ecrire('lettre', d); ongletLettre(zone); }));
  $$('[data-l]', zone).forEach((el) => el.addEventListener('input', () => { d[el.dataset.l] = el.value; ecrire('lettre', d); generer(); }));
  $('#generer').addEventListener('click', generer);
  $('#copier').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#lettre').innerText); toast(l.copie); } catch { toast('⚠️'); } });
  generer();
}

// ---------- Vérifier son CV ----------
function ongletVerif(zone) {
  const v = t('verif');
  zone.innerHTML = `<div class="atelier-grille">
    <div class="formulaire verre"><p style="margin:0;color:var(--doux)">${v.intro}</p><textarea id="cv-texte" style="min-height:360px" placeholder="${v.ph}">${esc(lire('cvTexte', ''))}</textarea><button class="btn primaire" id="analyser">🔎 ${v.analyser}</button></div>
    <div class="bloc verre"><div id="verif-res"></div></div>
  </div>`;
  const analyserCV = () => {
    const txt = $('#cv-texte').value;
    ecrire('cvTexte', txt);
    const n = sansAccents(txt);
    const mots = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    const verbes = /\b(gere|organise|coordonne|developpe|ameliore|reduit|augmente|forme|supervise|concu|cree|lance|negocie|analyse|resolu|accueilli|managed|organi[sz]ed|coordinated|developed|improved|reduced|increased|trained|supervised|designed|created|launched|negotiated|analy[sz]ed|resolved|led|built|quan ly|to chuc|dieu phoi|phat trien|cai thien|giam|tang|dao tao|giam sat|thiet ke|xay dung|trien khai|dam phan|phan tich|giai quyet)\b/g;
    const nbVerbes = (n.match(verbes) || []).length;
    const sections = [/(experience|kinh nghiem)/, /(formation|education|etudes|hoc van)/, /(competence|skill|ky nang)/].filter((r) => r.test(n)).length;
    const nbJe = (n.match(/\b(je|j'|i|toi)\b/g) || []).length;
    const checks = {
      courriel: /[\w.+-]+@[\w-]+\.[\w.]+/.test(txt),
      tel: /(\+?\d[\d\s().-]{7,}\d)/.test(txt),
      longueur: mots >= 150 && mots <= 700,
      verbes: nbVerbes >= 4,
      chiffres: (txt.match(/\d+\s?(%|\$|€|đ|clients|customers|khách|personnes|people|người|ans|years|năm)/gi) || []).length >= 2,
      sections: sections === 3,
      perso: !/(date de naissance|ne le|nee le|etat civil|marie|celibataire|nas\b|date of birth|marital status|married|single\b|sin\b|ngay sinh|tinh trang hon nhan)/.test(n),
      je: nbJe <= 5,
    };
    const score = Math.round((Object.values(checks).filter(Boolean).length / 8) * 100);
    $('#verif-res').innerHTML = txt.trim() ? `<h2 style="display:flex;justify-content:space-between;align-items:center">${v.score}<span class="note-rond" style="--v:${score};--col:${couleurNote(score)}"><span>${score}</span></span></h2>
      <div class="verif-res">${Object.entries(checks).map(([k, ok]) => `<div class="check"><span class="ic">${ok ? '✅' : '⚠️'}</span><span>${v.checks[k]}${k === 'longueur' ? ` <small style="color:var(--doux)">(${mots})</small>` : ''}</span></div>`).join('')}</div>
      <p style="color:var(--doux);font-size:.85rem;margin-top:12px">${t('conseilsCv').regles[2][2]}</p>`
      : `<div class="vide">📄 ${v.intro}</div>`;
  };
  $('#analyser').addEventListener('click', analyserCV);
  analyserCV();
}

// ---------- Papiers à préparer ----------
function ongletDocs(zone) {
  const docs = t('docs');
  const coches = lire('docs', {});
  const total = docs.groupes.reduce((a, g) => a + g[1].length, 0);
  const rendre = () => {
    const n = Object.values(coches).filter(Boolean).length;
    zone.innerHTML = `<div class="bloc verre" style="margin-bottom:14px"><p style="margin:0">${docs.intro}</p><div class="barre-prog"><i style="width:${(n / total) * 100}%"></i></div><small style="color:var(--doux)">${n} / ${total}</small></div>
      ${docs.groupes.map(([titre, items], g) => `<div class="docs-groupe verre"><h2 style="font-size:1.1rem">${titre}</h2>
        ${items.map((it, i) => `<label><input type="checkbox" data-d="${g}-${i}" ${coches[g + '-' + i] ? 'checked' : ''}><span>${esc(it)}</span></label>`).join('')}</div>`).join('')}`;
    $$('[data-d]', zone).forEach((c) => c.addEventListener('change', () => { coches[c.dataset.d] = c.checked; ecrire('docs', coches); rendre(); }));
  };
  rendre();
}

// ---------- Conseils ----------
function ongletConseils(zone) {
  const c = t('conseilsCv');
  zone.innerHTML = `<div class="regles">${c.regles.map(([ic, h, p]) => `<div class="regle verre"><div class="ic">${ic}</div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
    <div class="colonnes">
      <div class="bloc verre"><h2>🌍 ${c.pays}</h2><table class="tableau">${c.paysLignes.map(([p, txt]) => `<tr><td>${p}</td><td>${txt}</td></tr>`).join('')}</table></div>
      <div class="bloc verre"><h2>⚡ ${c.verbes}</h2><div class="nuage">${c.listeVerbes.map((v) => `<span class="puce">${v}</span>`).join('')}</div>
        <p style="margin-top:16px"><a class="btn primaire petit" href="#/atelier/cv">📄 ${t('atOnglets').cv} →</a></p></div>
    </div>`;
}

// ---------- Guides de rédaction ----------
function ongletRedaction(zone, id) {
  const r = t('redac');
  const g = GUIDES_DOCS.find((x) => x.id === id);
  if (g) {
    const liste = (titre, items, cls) => `<div class="bloc verre"><h2>${titre}</h2><ul class="${cls}">${items.map((x) => `<li>${esc(tr(x))}</li>`).join('')}</ul></div>`;
    const lettre = Object.entries(GUIDE_DE_LETTRE).find(([, gid]) => gid === g.id);
    zone.innerHTML = `<p class="no-print"><a class="btn petit" href="#/atelier/redaction">← ${r.retour}</a></p>
      <section class="bloc verre guide-doc-tete"><div class="ic">${g.icone}</div><div><h2 style="margin:0">${esc(tr(g.titre))}</h2><p style="margin:6px 0 0"><b>${r.quand} :</b> ${esc(tr(g.quand))}</p></div></section>
      <div class="colonnes" style="margin-top:14px">
        <div>${liste('🧱 ' + r.structure, g.structure, 'gd-liste num')}${liste('💡 ' + r.conseils, g.conseils, 'gd-liste')}${liste('🚫 ' + r.eviter, g.eviter, 'gd-liste')}
          ${lettre ? `<p class="no-print"><a class="btn primaire" href="#/atelier/lettre" data-type-lettre="${lettre[0]}">✉️ ${r.generateur}</a></p>` : ''}</div>
        <div class="apercu-cv-wrap"><div class="actions no-print" style="margin-bottom:10px"><b>📝 ${r.modele}</b><span class="espace"></span><button class="btn petit" id="copier-modele">📋 ${r.copier}</button><button class="btn primaire petit" onclick="print()">🖨️ ${t('imprimer')}</button></div>
          <div class="lettre-papier" id="modele" contenteditable="true" spellcheck="true"></div></div>
      </div>`;
    $('#modele').textContent = tr(g.modele);
    $('#copier-modele').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#modele').innerText); toast(t('lettre').copie); } catch { toast('⚠️'); } });
    const lien = $('[data-type-lettre]', zone);
    if (lien) lien.addEventListener('click', () => { ecrire('lettre', Object.assign(lire('lettre', {}), { type: lien.dataset.typeLettre })); });
    return;
  }
  zone.innerHTML = `<div class="bloc verre" style="margin-bottom:14px"><p style="margin:0">${r.intro}</p></div>
    ${Object.entries(CATS_DOCS).map(([cat, nom]) => `<h2 class="titre-section">${tr(nom)}</h2><div class="cartes">
      ${GUIDES_DOCS.filter((x) => x.cat === cat).map((x) => `<a class="carte verre guide-doc" href="#/atelier/redaction/${x.id}"><div class="ic">${x.icone}</div><h3>${esc(tr(x.titre))}</h3><p>${esc(tr(x.quand))}</p></a>`).join('')}</div>`).join('')}`;
}
