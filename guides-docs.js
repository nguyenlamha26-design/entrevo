// =====================================================================
//  Entrevo — guides de rédaction des documents (fr, en, vi).
//  Chaque guide : quand l'utiliser, structure, conseils, à éviter, modèle.
//  Les crochets [ ] du modèle sont à remplacer par tes informations.
// =====================================================================

const GD = (id, icone, cat, titre, quand, structure, conseils, eviter, modele) => ({ id, icone, cat, titre, quand, structure, conseils, eviter, modele });

const CATS_DOCS = {
  lettres: L('Lettres', 'Letters', 'Thư'),
  cv: L('CV et profil', 'CV & profile', 'CV và hồ sơ'),
  courriels: L('Courriels', 'Emails', 'Email'),
  benevolat: L('Bénévolat', 'Volunteering', 'Tình nguyện'),
};

const GUIDES_DOCS = [
  GD('lettre-motivation', '✉️', 'lettres',
    L('La lettre de motivation (de présentation)', 'The cover letter', 'Thư xin việc (thư động lực)'),
    L('Avec chaque candidature, sauf si l’offre dit le contraire. Elle explique POURQUOI toi, pour CE poste, dans CETTE entreprise : ce que le CV ne dit pas.',
      'With every application unless the ad says otherwise. It explains WHY you, for THIS job, at THIS company: what the CV doesn’t say.',
      'Gửi kèm mọi hồ sơ, trừ khi tin tuyển dụng nói khác. Thư giải thích VÌ SAO là bạn, cho vị trí NÀY, tại công ty NÀY: điều mà CV không nói được.'),
    [L('En-tête : tes coordonnées, la date, le nom de l’entreprise et du destinataire.', 'Header: your contact details, the date, the company and recipient’s name.', 'Đầu thư: thông tin liên hệ, ngày tháng, tên công ty và người nhận.'),
     L('Objet : « Candidature au poste de… » (avec le numéro d’offre s’il y en a un).', 'Subject: “Application for the … position” (with the posting number if any).', 'Tiêu đề: “Ứng tuyển vị trí…” (kèm mã tin nếu có).'),
     L('1er paragraphe — VOUS : pourquoi cette entreprise t’attire (un fait précis).', '1st paragraph — YOU (the company): why it attracts you (a specific fact).', 'Đoạn 1 — QUÝ CÔNG TY: vì sao công ty thu hút bạn (một điều cụ thể).'),
     L('2e paragraphe — MOI : 2 ou 3 forces liées à l’offre, chacune avec une preuve chiffrée.', '2nd paragraph — ME: 2 or 3 strengths tied to the ad, each with measurable proof.', 'Đoạn 2 — TÔI: 2–3 điểm mạnh gắn với yêu cầu, mỗi điểm có dẫn chứng bằng số.'),
     L('3e paragraphe — NOUS : ce que vous ferez ensemble, ta disponibilité, demande de rencontre.', '3rd paragraph — US: what you’ll achieve together, your availability, request for a meeting.', 'Đoạn 3 — CHÚNG TA: điều hai bên cùng đạt được, thời gian có thể bắt đầu, đề nghị gặp mặt.'),
     L('Formule de politesse et signature.', 'Closing and signature.', 'Lời chào kết và chữ ký.')],
    [L('Une page maximum, 250 à 400 mots.', 'One page maximum, 250 to 400 words.', 'Tối đa một trang, 250–400 từ.'),
     L('Reprends 2 ou 3 mots-clés de l’annonce.', 'Reuse 2 or 3 keywords from the ad.', 'Dùng lại 2–3 từ khóa trong tin tuyển dụng.'),
     L('Une lettre par entreprise : change au moins le premier paragraphe.', 'One letter per company: change at least the first paragraph.', 'Mỗi công ty một lá thư: ít nhất phải đổi đoạn đầu.'),
     L('Adresse-la à une personne si tu peux trouver son nom.', 'Address it to a person if you can find their name.', 'Gửi đến một người cụ thể nếu tìm được tên.'),
     L('Envoie-la en PDF, nommée « Prenom-Nom-Lettre.pdf ».', 'Send it as a PDF named “First-Last-Letter.pdf”.', 'Gửi dạng PDF, đặt tên “Ten-Ho-Thu.pdf”.')],
    [L('Commencer par « Je me permets de… » et parler seulement de toi.', 'Starting with “I am writing to…” and talking only about yourself.', 'Mở đầu sáo rỗng và chỉ nói về bản thân.'),
     L('Répéter ton CV ligne par ligne.', 'Repeating your CV line by line.', 'Lặp lại CV từng dòng.'),
     L('Les fautes et le mauvais nom d’entreprise (copier-coller !).', 'Typos and the wrong company name (copy-paste!).', 'Lỗi chính tả và ghi sai tên công ty (do sao chép!).')],
    L(`Linh Tran
Rimouski (Québec) · 418 555-0142 · linh.tran@exemple.ca

Rimouski, le [date]

Madame Isabelle Gagnon
Directrice des ressources humaines
[Entreprise]

Objet : Candidature au poste de conseillère au service à la clientèle (offre n° 2026-14)

Madame Gagnon,

Votre engagement à offrir un service humain et rapide, souligné dans votre récent prix régional, m’a donné envie de rejoindre votre équipe.

Depuis deux ans, je sers plus de 150 clients par jour à l’Épicerie du Quartier sans aucun écart de caisse. J’ai aussi formé quatre nouveaux employés et proposé un affichage qui a réduit de 30 % les questions au comptoir. Bilingue, je parle également vietnamien, un atout pour votre clientèle diversifiée.

Disponible dès le [date], je serais heureuse de vous rencontrer pour discuter de la façon dont je peux contribuer à la satisfaction de vos clients.

Je vous prie d’agréer, Madame, mes salutations distinguées.

Linh Tran`,
      `Linh Tran
Rimouski, QC · 418 555-0142 · linh.tran@example.ca

[Date]

Ms. Isabelle Gagnon
Human Resources Director
[Company]

Re: Application for Customer Service Representative (posting #2026-14)

Dear Ms. Gagnon,

Your commitment to fast, human service, highlighted by your recent regional award, is what made me want to join your team.

For two years I have served over 150 customers a day at Neighbourhood Grocery with zero till discrepancies. I also trained four new employees and suggested signage that cut counter questions by 30%. I am bilingual and also speak Vietnamese, an asset for your diverse clientele.

I am available from [date] and would welcome the chance to discuss how I can contribute to your customers’ satisfaction.

Sincerely,

Linh Tran`,
      `Trần Thùy Linh
TP. Hồ Chí Minh · 0901 234 567 · linh.tran@vidu.vn

TP. Hồ Chí Minh, ngày [ngày] tháng [tháng] năm [năm]

Kính gửi: Chị Nguyễn Thu Hà
Trưởng phòng Nhân sự, [Tên công ty]

V/v: Ứng tuyển vị trí Nhân viên chăm sóc khách hàng (mã tin 2026-14)

Kính gửi Chị Hà,

Cam kết mang đến dịch vụ nhanh chóng và tận tâm của Quý công ty, thể hiện qua giải thưởng khu vực gần đây, là lý do tôi mong muốn được gia nhập đội ngũ.

Trong hai năm qua, tôi phục vụ hơn 150 khách mỗi ngày tại Siêu thị Khu Phố mà không sai lệch quỹ lần nào. Tôi cũng đào tạo bốn nhân viên mới và đề xuất bảng hướng dẫn giúp giảm 30% câu hỏi tại quầy. Tôi thành thạo tiếng Anh và tiếng Pháp, là lợi thế với tệp khách hàng đa dạng của công ty.

Tôi có thể bắt đầu từ [ngày] và rất mong có dịp trao đổi về cách tôi có thể góp phần làm hài lòng khách hàng của Quý công ty.

Trân trọng,

Trần Thùy Linh`)),

  GD('lettre-benevolat', '🤝', 'benevolat',
    L('La lettre pour devenir bénévole', 'The volunteer application letter', 'Thư đăng ký làm tình nguyện viên'),
    L('Quand un organisme demande une lettre, ou pour te présenter à un organisme qui ne publie pas d’offre. Plus courte qu’une lettre d’emploi, elle mise sur ta motivation et ta fiabilité.',
      'When an organisation asks for a letter, or to introduce yourself to one that doesn’t post openings. Shorter than a job letter, it focuses on motivation and reliability.',
      'Khi tổ chức yêu cầu thư, hoặc để tự giới thiệu với tổ chức không đăng tin. Ngắn hơn thư xin việc, tập trung vào động lực và sự đáng tin cậy.'),
    [L('Pourquoi cette cause et cet organisme (une raison personnelle).', 'Why this cause and this organisation (a personal reason).', 'Vì sao chọn mục đích và tổ chức này (một lý do cá nhân).'),
     L('Ce que tu peux offrir : compétences, langues, expérience.', 'What you can offer: skills, languages, experience.', 'Điều bạn có thể đóng góp: kỹ năng, ngôn ngữ, kinh nghiệm.'),
     L('Tes disponibilités précises (jours, heures, durée de l’engagement).', 'Your exact availability (days, hours, length of commitment).', 'Thời gian cụ thể (ngày, giờ, thời gian cam kết).'),
     L('Ce que tu aimerais apprendre.', 'What you would like to learn.', 'Điều bạn mong học được.'),
     L('Remerciement et coordonnées.', 'Thanks and contact details.', 'Lời cảm ơn và thông tin liên hệ.')],
    [L('Une demi-page suffit.', 'Half a page is enough.', 'Nửa trang là đủ.'),
     L('Mentionne que tu acceptes la vérification des antécédents si l’organisme travaille avec des enfants ou des aînés.', 'Mention you agree to a background check if the organisation works with children or seniors.', 'Nói rõ bạn đồng ý kiểm tra lý lịch nếu tổ chức làm việc với trẻ em hoặc người cao tuổi.'),
     L('Sois réaliste sur ton temps : la fiabilité compte plus que la quantité.', 'Be realistic about your time: reliability matters more than quantity.', 'Thực tế về thời gian: sự đều đặn quan trọng hơn số giờ.'),
     L('Pour des heures obligatoires (école), dis-le simplement, mais montre aussi ton intérêt.', 'For required hours (school), say so simply, but also show real interest.', 'Nếu làm vì giờ bắt buộc ở trường, cứ nói thật nhưng hãy thể hiện sự quan tâm thật sự.')],
    [L('Une lettre générique envoyée à tous les organismes.', 'A generic letter sent to every organisation.', 'Một lá thư chung chung gửi cho mọi tổ chức.'),
     L('Promettre plus de temps que tu n’en as.', 'Promising more time than you have.', 'Hứa nhiều thời gian hơn thực tế.')],
    L(`Bonjour [Nom de la personne responsable des bénévoles],

Je souhaite offrir mon aide comme bénévole à [Organisme]. Quand ma famille est arrivée au Canada, un organisme comme le vôtre nous a aidés à trouver nos repères ; j’aimerais à mon tour donner de mon temps.

Je parle français, anglais et vietnamien, et j’ai l’habitude d’accueillir le public grâce à mon emploi en épicerie. Je suis à l’aise pour l’accueil, le tri des denrées ou l’aide aux devoirs.

Je suis disponible les samedis de 9 h à 13 h, au moins jusqu’en juin. J’accepte volontiers la vérification des antécédents judiciaires.

J’aimerais aussi apprendre comment fonctionne un organisme communautaire de l’intérieur.

Merci de votre attention. Vous pouvez me joindre au [téléphone] ou à [courriel].

[Prénom Nom]`,
      `Hello [Name of the volunteer coordinator],

I would like to offer my help as a volunteer at [Organisation]. When my family arrived in Canada, an organisation like yours helped us find our way; I would now like to give my time in return.

I speak English, French and Vietnamese, and I am used to welcoming the public through my grocery store job. I am comfortable with reception, sorting donations or homework help.

I am available on Saturdays from 9 a.m. to 1 p.m., at least until June. I am happy to complete a criminal background check.

I would also love to learn how a community organisation works from the inside.

Thank you for your time. You can reach me at [phone] or [email].

[First Last]`,
      `Kính gửi [Tên người phụ trách tình nguyện viên],

Tôi mong muốn được tham gia làm tình nguyện viên tại [Tên tổ chức]. Khi gia đình tôi mới đến Canada, một tổ chức như của anh/chị đã giúp chúng tôi làm quen với cuộc sống mới; nay tôi muốn đóng góp lại thời gian của mình.

Tôi nói được tiếng Việt, tiếng Anh và tiếng Pháp, và quen tiếp đón khách nhờ công việc ở siêu thị. Tôi có thể hỗ trợ tiếp đón, phân loại hàng quyên góp hoặc kèm bài cho các em.

Tôi có thể tham gia vào thứ Bảy, từ 9 giờ đến 13 giờ, ít nhất đến tháng Sáu. Tôi sẵn sàng thực hiện kiểm tra lý lịch tư pháp.

Tôi cũng mong được tìm hiểu cách một tổ chức cộng đồng vận hành từ bên trong.

Xin cảm ơn anh/chị. Anh/chị có thể liên hệ với tôi qua [số điện thoại] hoặc [email].

[Họ và tên]`)),

  GD('benevolat-cv', '🌟', 'benevolat',
    L('Mettre le bénévolat en valeur dans son CV', 'Showcasing volunteering on your CV', 'Đưa hoạt động tình nguyện vào CV'),
    L('Toujours, surtout pour un premier emploi, après une pause ou en changement de carrière. Pour un recruteur, le bénévolat est de l’expérience réelle.',
      'Always, especially for a first job, after a break or when changing careers. To a recruiter, volunteering is real experience.',
      'Luôn luôn, nhất là với việc làm đầu tiên, sau thời gian nghỉ hoặc khi đổi ngành. Với nhà tuyển dụng, tình nguyện là kinh nghiệm thật.'),
    [L('Si c’est lié au poste : mets-le dans « Expérience », comme un emploi.', 'If it relates to the job: put it under “Experience”, like a job.', 'Nếu liên quan đến công việc: đặt trong mục “Kinh nghiệm” như một công việc.'),
     L('Sinon : une section « Bénévolat et engagement ».', 'Otherwise: a “Volunteering & involvement” section.', 'Nếu không: tạo mục “Tình nguyện và hoạt động xã hội”.'),
     L('Format : rôle · organisme · période · 2 ou 3 réalisations.', 'Format: role · organisation · dates · 2 or 3 achievements.', 'Định dạng: vai trò · tổ chức · thời gian · 2–3 thành tích.'),
     L('Commence chaque réalisation par un verbe d’action et ajoute un chiffre.', 'Start each achievement with an action verb and add a number.', 'Bắt đầu mỗi thành tích bằng động từ hành động và thêm con số.')],
    [L('« Bénévole » ne suffit pas : précise ce que tu as fait.', '“Volunteer” isn’t enough: say what you did.', 'Chỉ ghi “tình nguyện viên” là chưa đủ: hãy nói rõ bạn đã làm gì.'),
     L('Indique le nombre d’heures si c’est impressionnant (ex. 120 heures).', 'Give the number of hours if impressive (e.g. 120 hours).', 'Ghi số giờ nếu ấn tượng (ví dụ 120 giờ).'),
     L('Les responsables d’organismes font d’excellentes références.', 'Organisation coordinators make excellent references.', 'Người phụ trách tổ chức là người tham chiếu rất tốt.')],
    [L('Lister 10 petites activités sans détails.', 'Listing 10 small activities without details.', 'Liệt kê 10 hoạt động nhỏ mà không có chi tiết.'),
     L('Mentionner des engagements politiques ou religieux sans lien avec le poste (à toi de juger).', 'Mentioning political or religious involvement unrelated to the job (your call).', 'Ghi hoạt động chính trị hoặc tôn giáo không liên quan (tùy bạn cân nhắc).')],
    L(`BÉNÉVOLAT ET ENGAGEMENT

Bénévole à l’accueil — Banque alimentaire de Rimouski          2024 – aujourd’hui
• Accueilli plus de 60 familles par semaine, en français, anglais et vietnamien
• Formé 5 nouveaux bénévoles au tri des denrées
• Proposé un horaire partagé qui a réduit les absences de 50 %

Tutrice bénévole — Maison des jeunes                            2023 (120 heures)
• Aidé 8 élèves du secondaire en mathématiques ; 6 ont réussi leur examen`,
      `VOLUNTEERING & INVOLVEMENT

Reception volunteer — Rimouski Food Bank                        2024 – present
• Welcomed 60+ families a week in English, French and Vietnamese
• Trained 5 new volunteers in sorting donations
• Suggested a shared schedule that cut absences by 50%

Volunteer tutor — Youth Centre                                   2023 (120 hours)
• Helped 8 high-school students in maths; 6 passed their exam`,
      `TÌNH NGUYỆN VÀ HOẠT ĐỘNG XÃ HỘI

Tình nguyện viên tiếp đón — Ngân hàng thực phẩm Rimouski         2024 – nay
• Tiếp đón hơn 60 gia đình mỗi tuần bằng tiếng Việt, tiếng Anh và tiếng Pháp
• Hướng dẫn 5 tình nguyện viên mới phân loại hàng
• Đề xuất lịch trực chung giúp giảm 50% số người vắng mặt

Gia sư tình nguyện — Nhà văn hóa thanh thiếu niên                2023 (120 giờ)
• Kèm toán cho 8 học sinh trung học; 6 em đậu kỳ thi`)),

  GD('cv-sans-experience', '🌱', 'cv',
    L('Le CV sans expérience (premier emploi)', 'The CV with no experience (first job)', 'CV khi chưa có kinh nghiệm (việc làm đầu tiên)'),
    L('Pour un premier emploi, un emploi étudiant ou après des études. Tu as plus d’expérience que tu ne le crois.',
      'For a first job, a student job or after your studies. You have more experience than you think.',
      'Cho việc làm đầu tiên, việc làm thêm khi đi học hoặc sau khi tốt nghiệp. Bạn có nhiều kinh nghiệm hơn bạn nghĩ.'),
    [L('Profil : 2 phrases sur tes qualités et ce que tu cherches.', 'Profile: 2 sentences on your qualities and what you’re looking for.', 'Giới thiệu: 2 câu về ưu điểm và điều bạn tìm kiếm.'),
     L('Formation en premier, avec projets et cours pertinents.', 'Education first, with relevant projects and courses.', 'Học vấn đặt lên trước, kèm dự án và môn học liên quan.'),
     L('Expériences diverses : bénévolat, gardiennage, sports, comités, projets scolaires.', 'Varied experience: volunteering, babysitting, sports, committees, school projects.', 'Kinh nghiệm đa dạng: tình nguyện, trông trẻ, thể thao, ban cán sự, dự án ở trường.'),
     L('Compétences : langues, logiciels, certificats (premiers soins, RCR).', 'Skills: languages, software, certificates (first aid, CPR).', 'Kỹ năng: ngôn ngữ, phần mềm, chứng chỉ (sơ cứu, hồi sức tim phổi).'),
     L('Intérêts qui montrent une qualité (capitaine d’équipe = leadership).', 'Interests that show a quality (team captain = leadership).', 'Sở thích thể hiện phẩm chất (đội trưởng = khả năng lãnh đạo).')],
    [L('Une seule page, aérée.', 'One page, with white space.', 'Một trang, thoáng mắt.'),
     L('Traduis tes activités en compétences : « gardiennage » = responsabilité, gestion de crise.', 'Translate activities into skills: “babysitting” = responsibility, crisis management.', 'Chuyển hoạt động thành kỹ năng: “trông trẻ” = trách nhiệm, xử lý tình huống.'),
     L('Mets tes disponibilités si tu vises un emploi étudiant.', 'Add your availability if you’re aiming for a student job.', 'Ghi thời gian rảnh nếu bạn tìm việc làm thêm.')],
    [L('Écrire « aucune expérience ».', 'Writing “no experience”.', 'Ghi “không có kinh nghiệm”.'),
     L('Inventer des emplois.', 'Inventing jobs.', 'Bịa ra công việc.'),
     L('Un courriel peu sérieux (licorne_2008@…).', 'An unprofessional email (unicorn_2008@…).', 'Email thiếu nghiêm túc (kylan_dethuong@…).')],
    L(`MINH NGUYEN
Rimouski · 418 555-0199 · minh.nguyen@exemple.ca

PROFIL
Élève de 5e secondaire responsable et souriant, à l’aise avec le public. Cherche un emploi d’été en service à la clientèle.

FORMATION
Diplôme d’études secondaires (en cours) — École Paul-Hubert          2027
• Projet : organisation d’une collecte de fonds de 1 200 $ pour l’album des finissants

EXPÉRIENCE ET ENGAGEMENT
Gardien d’enfants — Familles du quartier                              2024 – aujourd’hui
• Gardé 3 enfants de 4 à 9 ans, 2 soirs par semaine
Capitaine — Équipe de soccer U17                                       2025
• Organisé les covoiturages et motivé une équipe de 18 joueurs

COMPÉTENCES
Français, anglais, vietnamien · Excel et Canva · Premiers soins (Croix-Rouge, 2025)

DISPONIBILITÉS
Temps plein du 20 juin au 25 août`,
      `MINH NGUYEN
Rimouski · 418 555-0199 · minh.nguyen@example.ca

PROFILE
Responsible, friendly grade 11 student, comfortable with the public. Looking for a summer customer service job.

EDUCATION
High school diploma (in progress) — Paul-Hubert School               2027
• Project: organised a $1,200 fundraiser for the graduation yearbook

EXPERIENCE & INVOLVEMENT
Babysitter — Neighbourhood families                                    2024 – present
• Cared for 3 children aged 4 to 9, two evenings a week
Captain — U17 soccer team                                              2025
• Organised carpools and motivated a team of 18 players

SKILLS
English, French, Vietnamese · Excel and Canva · First aid (Red Cross, 2025)

AVAILABILITY
Full time from June 20 to August 25`,
      `NGUYỄN VĂN MINH
TP. Hồ Chí Minh · 0901 765 432 · minh.nguyen@vidu.vn

GIỚI THIỆU
Học sinh lớp 12 có trách nhiệm, vui vẻ, tự tin giao tiếp. Tìm việc làm hè trong lĩnh vực chăm sóc khách hàng.

HỌC VẤN
Trung học phổ thông (đang học) — Trường THPT Lê Quý Đôn               2027
• Dự án: tổ chức gây quỹ 30 triệu đồng cho kỷ yếu khóa học

KINH NGHIỆM VÀ HOẠT ĐỘNG
Trông trẻ — Các gia đình trong khu phố                               2024 – nay
• Trông 3 bé từ 4 đến 9 tuổi, hai buổi tối mỗi tuần
Đội trưởng — Đội bóng đá U17                                          2025
• Sắp xếp đưa đón và động viên đội 18 cầu thủ

KỸ NĂNG
Tiếng Việt, tiếng Anh · Excel và Canva · Sơ cứu (Hội Chữ thập đỏ, 2025)

THỜI GIAN CÓ THỂ LÀM
Toàn thời gian từ 20/6 đến 25/8`)),

  GD('candidature-spontanee', '🎯', 'lettres',
    L('La candidature spontanée', 'The unsolicited application', 'Ứng tuyển tự do (khi chưa có tin tuyển dụng)'),
    L('Quand une entreprise t’intéresse mais n’a publié aucune offre. Beaucoup de postes ne sont jamais affichés.',
      'When a company interests you but hasn’t posted any opening. Many jobs are never advertised.',
      'Khi bạn quan tâm đến một công ty nhưng họ chưa đăng tin. Nhiều vị trí không bao giờ được đăng công khai.'),
    [L('Cible un service et une personne (LinkedIn, site web, appel à l’accueil).', 'Target a department and a person (LinkedIn, website, call reception).', 'Nhắm đến một phòng ban và một người cụ thể (LinkedIn, website, gọi lễ tân).'),
     L('Explique pourquoi CETTE entreprise.', 'Explain why THIS company.', 'Giải thích vì sao là công ty NÀY.'),
     L('Propose un type de poste ou un problème que tu peux résoudre.', 'Suggest a type of role or a problem you can solve.', 'Đề xuất một loại vị trí hoặc vấn đề bạn có thể giải quyết.'),
     L('Demande une courte rencontre plutôt qu’un emploi.', 'Ask for a short meeting rather than a job.', 'Xin một buổi gặp ngắn thay vì xin việc ngay.'),
     L('Relance une fois, 10 jours plus tard.', 'Follow up once, 10 days later.', 'Nhắc lại một lần sau 10 ngày.')],
    [L('Plus courte qu’une lettre classique : 150 à 250 mots.', 'Shorter than a regular letter: 150 to 250 words.', 'Ngắn hơn thư thường: 150–250 từ.'),
     L('Garde une trace de tes envois dans un tableau.', 'Keep track of what you sent in a spreadsheet.', 'Ghi lại các lần gửi trong một bảng.')],
    [L('Envoyer le même courriel à 50 entreprises en copie.', 'Sending the same email to 50 companies in copy.', 'Gửi cùng một email cho 50 công ty một lúc.')],
    L(`Bonjour Monsieur Roy,

Je suis votre entreprise depuis l’ouverture de votre deuxième atelier à Rimouski, et votre virage vers l’ébénisterie écoresponsable m’inspire.

Diplômé en techniques du meuble, j’ai réalisé 15 pièces sur mesure pendant mon stage, dont deux pour des clients commerciaux. Si votre croissance vous amène à renforcer l’équipe de production, j’aimerais y contribuer.

Accepteriez-vous un échange de 15 minutes dans les prochaines semaines ? Mon CV et mon portfolio sont joints.

Merci de votre temps,
[Prénom Nom] · [téléphone]`,
      `Hello Mr. Roy,

I have followed your company since you opened your second workshop in Rimouski, and your shift toward eco-friendly cabinetmaking inspires me.

I graduated in furniture technology and built 15 custom pieces during my internship, including two for commercial clients. If your growth leads you to strengthen the production team, I would love to contribute.

Would you be open to a 15-minute conversation in the coming weeks? My CV and portfolio are attached.

Thank you for your time,
[First Last] · [phone]`,
      `Kính gửi anh Roy,

Tôi theo dõi công ty từ khi anh mở xưởng thứ hai ở Rimouski, và hướng đi đồ gỗ thân thiện môi trường của công ty truyền cảm hứng cho tôi.

Tôi tốt nghiệp ngành kỹ thuật đồ gỗ và đã làm 15 sản phẩm theo yêu cầu trong kỳ thực tập, trong đó có hai sản phẩm cho khách doanh nghiệp. Nếu công ty mở rộng đội sản xuất, tôi rất mong được đóng góp.

Anh có thể dành 15 phút trao đổi trong vài tuần tới không? Tôi xin gửi kèm CV và portfolio.

Cảm ơn anh đã dành thời gian,
[Họ và tên] · [số điện thoại]`)),

  GD('lettre-stage', '🎓', 'lettres',
    L('La lettre pour un stage', 'The internship letter', 'Thư xin thực tập'),
    L('Pour un stage obligatoire ou volontaire. Le recruteur sait que tu débutes : il regarde ta motivation, tes cours et ta capacité d’apprendre.',
      'For a required or voluntary internship. The recruiter knows you’re starting out: they look at motivation, courses and ability to learn.',
      'Cho kỳ thực tập bắt buộc hoặc tự nguyện. Nhà tuyển dụng biết bạn mới bắt đầu: họ xem động lực, môn học và khả năng học hỏi.'),
    [L('Ton programme, ton année et les dates exactes du stage.', 'Your program, year and the exact internship dates.', 'Ngành học, năm học và thời gian thực tập chính xác.'),
     L('Pourquoi cette entreprise pour apprendre.', 'Why this company to learn.', 'Vì sao chọn công ty này để học hỏi.'),
     L('Les cours, projets ou outils qui te rendent utile dès le départ.', 'Courses, projects or tools that make you useful from day one.', 'Môn học, dự án hoặc công cụ giúp bạn làm được việc ngay.'),
     L('Ce que tu veux apprendre (2 objectifs précis).', 'What you want to learn (2 specific goals).', 'Điều bạn muốn học (2 mục tiêu cụ thể).'),
     L('Les modalités : rémunéré ou non, crédits, superviseur de l’école.', 'The terms: paid or not, credits, school supervisor.', 'Điều kiện: có lương hay không, tín chỉ, giảng viên hướng dẫn.')],
    [L('Joins ton relevé de notes si tes résultats sont bons.', 'Attach your transcript if your grades are good.', 'Gửi kèm bảng điểm nếu kết quả tốt.'),
     L('Écris 3 à 4 mois avant la date du stage.', 'Write 3 to 4 months before the internship.', 'Gửi trước kỳ thực tập 3–4 tháng.')],
    [L('« Je dois faire un stage pour mon diplôme » comme seule motivation.', '“I need an internship for my degree” as your only motivation.', '“Tôi cần thực tập để tốt nghiệp” là lý do duy nhất.')],
    L(`Objet : Demande de stage en comptabilité — du 12 janvier au 3 avril

Madame Côté,

Étudiante en 3e année en techniques de comptabilité au Cégep de Rimouski, je souhaite faire mon stage de fin d’études dans votre cabinet, reconnu pour l’accompagnement des PME de la région.

J’ai déjà utilisé Sage 50 et Excel avancé dans mes cours, et j’ai préparé les états financiers d’une entreprise fictive de 40 employés, projet noté 94 %.

Pendant ce stage, j’aimerais apprendre à préparer des déclarations de taxes réelles et à communiquer avec des clients. Le stage est crédité (12 semaines, 35 h) et supervisé par mon enseignante, Mme Dubé.

Je serais ravie de vous rencontrer.

[Prénom Nom]`,
      `Subject: Accounting internship request — January 12 to April 3

Dear Ms. Côté,

As a third-year accounting student at Cégep de Rimouski, I would like to complete my final internship at your firm, known for supporting the region’s small businesses.

I have used Sage 50 and advanced Excel in class, and prepared the financial statements of a fictional 40-employee company, a project graded 94%.

During this internship, I hope to learn how to prepare real tax returns and communicate with clients. The internship is for credit (12 weeks, 35 h/week) and supervised by my teacher, Ms. Dubé.

I would be delighted to meet you.

[First Last]`,
      `V/v: Xin thực tập kế toán — từ 12/1 đến 3/4

Kính gửi Chị Côté,

Tôi là sinh viên năm ba ngành kế toán tại Cao đẳng Rimouski, mong muốn được thực tập tốt nghiệp tại văn phòng của chị, nơi nổi tiếng hỗ trợ các doanh nghiệp nhỏ trong vùng.

Tôi đã sử dụng Sage 50 và Excel nâng cao trong các môn học, và lập báo cáo tài chính cho một doanh nghiệp giả định 40 nhân viên, dự án đạt 94%.

Trong kỳ thực tập, tôi mong học cách lập tờ khai thuế thực tế và giao tiếp với khách hàng. Kỳ thực tập được tính tín chỉ (12 tuần, 35 giờ/tuần) và do cô Dubé hướng dẫn.

Tôi rất mong được gặp chị.

[Họ và tên]`)),

  GD('courriel-candidature', '📧', 'courriels',
    L('Le courriel d’envoi de candidature', 'The application email', 'Email gửi hồ sơ ứng tuyển'),
    L('Quand tu postules par courriel. C’est la première chose lue : court, clair, professionnel.',
      'When you apply by email. It’s the first thing read: short, clear, professional.',
      'Khi bạn ứng tuyển qua email. Đây là thứ được đọc đầu tiên: ngắn, rõ, chuyên nghiệp.'),
    [L('Objet : « Candidature — [poste] — [Prénom Nom] ».', 'Subject: “Application — [position] — [First Last]”.', 'Tiêu đề: “Ứng tuyển — [vị trí] — [Họ tên]”.'),
     L('3 ou 4 lignes : le poste, une phrase d’accroche, les pièces jointes.', '3 or 4 lines: the job, one hook sentence, the attachments.', '3–4 dòng: vị trí, một câu gây ấn tượng, tệp đính kèm.'),
     L('Signature complète avec téléphone.', 'Full signature with phone number.', 'Chữ ký đầy đủ kèm số điện thoại.')],
    [L('Pièces jointes en PDF, bien nommées.', 'Attachments as PDFs, properly named.', 'Tệp đính kèm dạng PDF, đặt tên rõ ràng.'),
     L('Envoie-toi d’abord un test.', 'Send yourself a test first.', 'Gửi thử cho chính mình trước.')],
    [L('Courriel vide avec seulement le CV.', 'An empty email with only the CV.', 'Email trống chỉ có CV.'),
     L('« Salut » ou des émojis.', '“Hey” or emojis.', '“Chào bạn” suồng sã hoặc biểu tượng cảm xúc.')],
    L(`Objet : Candidature — Préposée aux bénéficiaires — Amina Diallo

Bonjour Madame Tremblay,

Je vous transmets ma candidature au poste de préposée aux bénéficiaires (offre 2026-31). Forte de 300 heures de stage en CHSLD, j’ai à cœur le respect et la dignité des résidents.

Vous trouverez ci-joints mon CV et ma lettre de motivation. Je reste disponible pour une rencontre à votre convenance.

Merci et bonne journée,

Amina Diallo
418 555-0177 · amina.diallo@exemple.ca`,
      `Subject: Application — Personal Support Worker — Amina Diallo

Hello Ms. Tremblay,

Please find my application for the Personal Support Worker position (posting 2026-31). With 300 hours of placement in long-term care, I care deeply about residents’ respect and dignity.

My CV and cover letter are attached. I am available for a meeting at your convenience.

Thank you and have a good day,

Amina Diallo
418 555-0177 · amina.diallo@example.ca`,
      `Tiêu đề: Ứng tuyển — Nhân viên chăm sóc — Amina Diallo

Kính gửi Chị Tremblay,

Tôi xin gửi hồ sơ ứng tuyển vị trí nhân viên chăm sóc (mã tin 2026-31). Với 300 giờ thực tập tại trung tâm chăm sóc dài hạn, tôi luôn coi trọng sự tôn trọng và phẩm giá của người cao tuổi.

Tôi xin gửi kèm CV và thư xin việc. Tôi có thể tham gia phỏng vấn vào thời gian thuận tiện cho chị.

Xin cảm ơn và chúc chị một ngày tốt lành,

Amina Diallo
0901 555 177 · amina.diallo@vidu.vn`)),

  GD('remerciement', '🙏', 'courriels',
    L('Le courriel de remerciement après l’entretien', 'The thank-you email after the interview', 'Email cảm ơn sau buổi phỏng vấn'),
    L('Dans les 24 heures après chaque entretien. Peu de candidats le font : c’est un vrai plus.',
      'Within 24 hours of every interview. Few candidates do it: it’s a real plus.',
      'Trong vòng 24 giờ sau mỗi buổi phỏng vấn. Ít ứng viên làm điều này: đó là điểm cộng lớn.'),
    [L('Remercier pour le temps accordé.', 'Thank them for their time.', 'Cảm ơn vì đã dành thời gian.'),
     L('Rappeler un moment précis de la discussion.', 'Mention a specific moment of the conversation.', 'Nhắc lại một chi tiết cụ thể trong buổi trò chuyện.'),
     L('Redire ton intérêt en une phrase.', 'Restate your interest in one sentence.', 'Nhắc lại sự quan tâm trong một câu.')],
    [L('5 lignes maximum.', '5 lines maximum.', 'Tối đa 5 dòng.'),
     L('Un courriel à chaque personne du comité si tu as leurs adresses.', 'One email to each panel member if you have their addresses.', 'Gửi riêng cho từng thành viên hội đồng nếu có email.')],
    [L('Relancer pour savoir si tu as le poste dans ce même courriel.', 'Asking whether you got the job in the same email.', 'Hỏi luôn mình có được nhận không trong email này.')],
    L(`Objet : Merci pour notre rencontre

Bonjour Monsieur Lavoie,

Merci pour l’entretien de ce matin. J’ai particulièrement apprécié votre explication du nouveau projet de livraison à domicile : c’est exactement le type de défi qui me motive.

Je reste très intéressée par le poste et disponible pour toute information complémentaire.

Bonne journée,
[Prénom Nom]`,
      `Subject: Thank you for our meeting

Hello Mr. Lavoie,

Thank you for this morning’s interview. I especially appreciated your explanation of the new home delivery project: it’s exactly the kind of challenge that motivates me.

I remain very interested in the role and available for any further information.

Best regards,
[First Last]`,
      `Tiêu đề: Cảm ơn buổi gặp hôm nay

Kính gửi anh Lavoie,

Cảm ơn anh về buổi phỏng vấn sáng nay. Tôi đặc biệt ấn tượng với phần anh giới thiệu dự án giao hàng tận nhà mới: đó chính là thử thách khiến tôi hứng thú.

Tôi vẫn rất quan tâm đến vị trí này và sẵn sàng cung cấp thêm thông tin nếu cần.

Trân trọng,
[Họ và tên]`)),

  GD('relance', '🔔', 'courriels',
    L('La relance (sans nouvelles)', 'The follow-up (no news)', 'Email nhắc lại (khi chưa có tin)'),
    L('Quand le délai annoncé est dépassé, ou environ 10 jours après une candidature.', 'When the announced delay has passed, or about 10 days after applying.', 'Khi đã quá thời hạn được báo, hoặc khoảng 10 ngày sau khi nộp hồ sơ.'),
    [L('Rappelle le poste et la date de ta candidature ou de l’entretien.', 'Remind them of the job and the date of your application or interview.', 'Nhắc vị trí và ngày nộp hồ sơ hoặc phỏng vấn.'),
     L('Redis ton intérêt.', 'Restate your interest.', 'Nhắc lại sự quan tâm.'),
     L('Demande poliment où en est le processus.', 'Politely ask where the process stands.', 'Lịch sự hỏi quy trình đang đến đâu.')],
    [L('Une seule relance, deux au maximum.', 'One follow-up, two at most.', 'Chỉ nhắc một lần, tối đa hai lần.')],
    [L('Un ton impatient ou culpabilisant.', 'An impatient or guilt-tripping tone.', 'Giọng sốt ruột hoặc trách móc.')],
    L(`Objet : Suivi — candidature au poste de commis d’entrepôt

Bonjour Madame Gagnon,

J’ai passé l’entretien pour le poste de commis d’entrepôt le 12 novembre. Ce poste m’intéresse toujours beaucoup et je me demandais si vous aviez des nouvelles sur la suite du processus.

Merci de votre temps,
[Prénom Nom] · [téléphone]`,
      `Subject: Follow-up — warehouse clerk application

Hello Ms. Gagnon,

I interviewed for the warehouse clerk position on November 12. I am still very interested in the role and wondered whether there is any news about the next steps.

Thank you for your time,
[First Last] · [phone]`,
      `Tiêu đề: Hỏi thăm — hồ sơ vị trí nhân viên kho

Kính gửi chị Gagnon,

Tôi đã phỏng vấn vị trí nhân viên kho vào ngày 12/11. Tôi vẫn rất quan tâm đến vị trí này và muốn hỏi chị có thông tin gì về các bước tiếp theo không.

Cảm ơn chị đã dành thời gian,
[Họ và tên] · [số điện thoại]`)),

  GD('references', '📇', 'cv',
    L('La liste de références', 'The reference list', 'Danh sách người tham chiếu'),
    L('Souvent demandée après l’entretien. Prépare-la à l’avance, sur une page séparée du CV.',
      'Often asked for after the interview. Prepare it in advance, on a separate page from the CV.',
      'Thường được yêu cầu sau phỏng vấn. Chuẩn bị trước, trên một trang riêng ngoài CV.'),
    [L('2 ou 3 personnes qui t’ont vu·e travailler : superviseur, enseignant, responsable de bénévoles.', '2 or 3 people who have seen you work: supervisor, teacher, volunteer coordinator.', '2–3 người đã thấy bạn làm việc: quản lý, giáo viên, người phụ trách tình nguyện.'),
     L('Pour chacune : nom, titre, organisation, lien avec toi, téléphone, courriel.', 'For each: name, title, organisation, relationship to you, phone, email.', 'Mỗi người: họ tên, chức danh, tổ chức, quan hệ với bạn, điện thoại, email.'),
     L('Demande TOUJOURS leur accord avant, et préviens-les quand on risque d’appeler.', 'ALWAYS ask their permission first, and warn them when a call may come.', 'LUÔN xin phép trước, và báo họ khi có thể có người gọi.')],
    [L('Envoie-leur l’offre d’emploi pour qu’ils parlent des bonnes qualités.', 'Send them the job ad so they mention the right qualities.', 'Gửi họ tin tuyển dụng để họ nói đúng phẩm chất cần thiết.'),
     L('Remercie-les après, que tu aies le poste ou non.', 'Thank them afterwards, whether or not you get the job.', 'Cảm ơn họ sau đó, dù bạn có được nhận hay không.')],
    [L('Mettre des membres de ta famille ou des amis.', 'Listing family members or friends.', 'Ghi người thân hoặc bạn bè.')],
    L(`RÉFÉRENCES — Linh Tran

Isabelle Gagnon
Gérante, Épicerie du Quartier — ma superviseure de 2023 à aujourd’hui
418 555-0101 · i.gagnon@exemple.ca

Marc Lavoie
Coordonnateur des bénévoles, Banque alimentaire de Rimouski — responsable de mon engagement depuis 2024
418 555-0102 · m.lavoie@exemple.ca`,
      `REFERENCES — Linh Tran

Isabelle Gagnon
Manager, Neighbourhood Grocery — my supervisor from 2023 to present
418 555-0101 · i.gagnon@example.ca

Marc Lavoie
Volunteer Coordinator, Rimouski Food Bank — oversaw my volunteering since 2024
418 555-0102 · m.lavoie@example.ca`,
      `NGƯỜI THAM CHIẾU — Trần Thùy Linh

Nguyễn Thu Hà
Cửa hàng trưởng, Siêu thị Khu Phố — quản lý trực tiếp của tôi từ 2023 đến nay
0901 555 101 · ha.nguyen@vidu.vn

Lê Minh Huy
Điều phối viên tình nguyện, Ngân hàng thực phẩm — phụ trách tôi từ 2024
0901 555 102 · huy.le@vidu.vn`)),

  GD('linkedin', '💼', 'cv',
    L('Le profil LinkedIn', 'The LinkedIn profile', 'Hồ sơ LinkedIn'),
    L('Les recruteurs le consultent souvent avant l’entretien. Il complète ton CV et te rend trouvable.',
      'Recruiters often check it before the interview. It complements your CV and makes you findable.',
      'Nhà tuyển dụng thường xem trước buổi phỏng vấn. Hồ sơ bổ sung cho CV và giúp bạn được tìm thấy.'),
    [L('Photo professionnelle, souriante, fond simple.', 'Professional, smiling photo, simple background.', 'Ảnh chuyên nghiệp, mỉm cười, phông đơn giản.'),
     L('Titre : ce que tu fais ou vises + 2 mots-clés (« Technicienne comptable | Paie | Excel »).', 'Headline: what you do or aim for + 2 keywords (“Accounting technician | Payroll | Excel”).', 'Tiêu đề: việc bạn làm hoặc hướng tới + 2 từ khóa (“Kỹ thuật viên kế toán | Lương | Excel”).'),
     L('Section « Infos » : 3 courts paragraphes, à la première personne.', '“About” section: 3 short paragraphs, in the first person.', 'Mục “Giới thiệu”: 3 đoạn ngắn, ngôi thứ nhất.'),
     L('Expériences et bénévolat avec réalisations.', 'Experience and volunteering with achievements.', 'Kinh nghiệm và tình nguyện kèm thành tích.'),
     L('Compétences et recommandations de collègues.', 'Skills and recommendations from colleagues.', 'Kỹ năng và lời giới thiệu từ đồng nghiệp.')],
    [L('Personnalise l’adresse (linkedin.com/in/prenom-nom).', 'Customise the URL (linkedin.com/in/first-last).', 'Tùy chỉnh đường dẫn (linkedin.com/in/ten-ho).'),
     L('Active « Open to work » visible aux recruteurs seulement si tu es en poste.', 'Turn on “Open to work” for recruiters only if you are employed.', 'Bật “Open to work” chỉ hiển thị với nhà tuyển dụng nếu bạn đang đi làm.')],
    [L('Un profil vide ou différent de ton CV (dates, titres).', 'An empty profile or one that contradicts your CV (dates, titles).', 'Hồ sơ trống hoặc khác với CV (ngày tháng, chức danh).')],
    L(`Titre : Conseillère au service à la clientèle | Trilingue FR-EN-VI | Résolution de problèmes

Infos :
J’aime transformer un client inquiet en client rassuré. Depuis 3 ans, je sers plus de 150 personnes par jour dans le commerce de détail, sans écart de caisse.

Trilingue (français, anglais, vietnamien), je forme les nouveaux employés et je propose des améliorations simples qui font gagner du temps à toute l’équipe.

Je cherche à rejoindre une équipe de service à la clientèle où apprendre et aider vont de pair.`,
      `Headline: Customer Service Representative | Trilingual EN-FR-VI | Problem solving

About:
I love turning a worried customer into a reassured one. For 3 years I have served 150+ people a day in retail, with zero till discrepancies.

Trilingual (English, French, Vietnamese), I train new employees and suggest simple improvements that save the whole team time.

I am looking to join a customer service team where learning and helping go hand in hand.`,
      `Tiêu đề: Nhân viên chăm sóc khách hàng | Ba ngôn ngữ Việt-Anh-Pháp | Giải quyết vấn đề

Giới thiệu:
Tôi thích biến một khách hàng lo lắng thành khách hàng yên tâm. Ba năm qua, tôi phục vụ hơn 150 người mỗi ngày trong ngành bán lẻ, không sai lệch quỹ.

Thành thạo ba ngôn ngữ (Việt, Anh, Pháp), tôi đào tạo nhân viên mới và đề xuất những cải tiến đơn giản giúp cả nhóm tiết kiệm thời gian.

Tôi mong gia nhập một đội chăm sóc khách hàng nơi học hỏi và giúp đỡ luôn song hành.`)),

  GD('demission', '👋', 'lettres',
    L('La lettre de démission (partir en bons termes)', 'The resignation letter (leaving on good terms)', 'Thư xin nghỉ việc (ra đi êm đẹp)'),
    L('Quand tu acceptes un nouvel emploi. Ton ancien employeur deviendra peut-être une référence : soigne ta sortie.',
      'When you accept a new job. Your former employer may become a reference: leave well.',
      'Khi bạn nhận công việc mới. Chỗ làm cũ có thể trở thành người tham chiếu: hãy rời đi chu đáo.'),
    [L('Annonce d’abord la nouvelle de vive voix à ton supérieur.', 'Tell your manager in person first.', 'Báo trực tiếp cho quản lý trước.'),
     L('Lettre : décision, date du dernier jour (respecte le préavis), remerciements.', 'Letter: decision, last day (respect the notice period), thanks.', 'Thư: quyết định, ngày làm cuối (đúng thời gian báo trước), lời cảm ơn.'),
     L('Propose d’aider à la transition.', 'Offer to help with the transition.', 'Đề nghị hỗ trợ bàn giao.')],
    [L('Courte et positive : 5 à 8 lignes.', 'Short and positive: 5 to 8 lines.', 'Ngắn gọn, tích cực: 5–8 dòng.'),
     L('Garde une copie datée.', 'Keep a dated copy.', 'Giữ lại một bản có ngày tháng.')],
    [L('Régler des comptes ou critiquer.', 'Settling scores or criticising.', 'Trút giận hoặc chỉ trích.'),
     L('Partir sans préavis.', 'Leaving without notice.', 'Nghỉ ngang không báo trước.')],
    L(`Objet : Démission

Madame Gagnon,

Je vous informe de ma décision de quitter mon poste de caissière-conseillère. Mon dernier jour sera le vendredi 19 décembre, soit deux semaines à compter d’aujourd’hui.

Je vous remercie pour votre confiance et pour tout ce que j’ai appris dans votre équipe. Je serai heureuse d’aider à former la personne qui me remplacera.

Cordialement,
[Prénom Nom]`,
      `Subject: Resignation

Dear Ms. Gagnon,

I am writing to inform you of my decision to resign from my position as cashier and sales associate. My last day will be Friday, December 19, two weeks from today.

Thank you for your trust and for everything I learned on your team. I will be happy to help train my replacement.

Kind regards,
[First Last]`,
      `V/v: Đơn xin nghỉ việc

Kính gửi Chị Hà,

Tôi xin thông báo quyết định nghỉ việc ở vị trí thu ngân kiêm tư vấn bán hàng. Ngày làm việc cuối cùng của tôi là thứ Sáu, 19/12, tức hai tuần kể từ hôm nay.

Tôi chân thành cảm ơn chị đã tin tưởng và cho tôi học hỏi rất nhiều trong thời gian qua. Tôi sẵn sàng hỗ trợ đào tạo người thay thế.

Trân trọng,
[Họ và tên]`)),
];
