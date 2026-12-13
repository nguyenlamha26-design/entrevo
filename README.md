# Entrevo — simulateur d’entretien d’embauche

Site statique (HTML, CSS, JS, sans dépendance ni serveur) pour s’entraîner aux entretiens d’embauche, en français, anglais et vietnamien. Style verre dépoli, thème clair ou sombre, recruteurs fictifs dessinés en SVG.

## Lancer en local

```
npx serve entrevo
```

Ou, dans l’app Claude, la configuration `entrevo` de `.claude/launch.json` (port 8777).

## Ce que fait le site

- **Scénarios** : 86 entretiens classés en 16 domaines (dont bénévolat et communautaire, transport et logistique, services publics, environnement et agriculture, arts, culture et tourisme, beauté, sport et bien-être), filtrables par domaine, niveau (débutant, intermédiaire, expérimenté) et type (présélection téléphonique, comportemental, technique, mixte, comité). Chaque fiche donne le contexte, le recruteur (ou le comité), des conseils et l’aperçu des questions.
- **Salle d’entretien** : le recruteur animé pose 6 questions (ouverture, 4 propres au poste, clôture). Réponse écrite ou dictée (Chrome, Edge), lecture à voix haute des questions, chronomètre, conseils.
- **Analyse** de chaque réponse : longueur, structure STAR, exemples et chiffres, clarté (tics de langage, mots négatifs, « nous » au lieu de « je »), puis **bilan** avec points forts et points à travailler, imprimable.
- **Questions fréquentes** : 32 questions en 5 catégories, avec pourquoi on la pose, comment répondre, quoi éviter, un exemple, et un entraînement ciblé. Six guides pratiques (STAR, veille de l’entretien, vidéo, non verbal, questions interdites, après l’entretien).
- **Atelier** : CV en 3 modèles et 8 couleurs (titres dans la langue choisie, impression en PDF), lettre générée puis modifiable (emploi, stage, bénévolat ou candidature spontanée), 12 guides de rédaction avec modèle complet (lettre de motivation, lettre de bénévolat, bénévolat dans le CV, CV sans expérience, stage, candidature spontanée, courriel d’envoi, remerciement, relance, références, LinkedIn, démission), vérificateur de CV, liste des papiers à préparer, conseils et normes par pays.
- **Mon parcours** : historique des simulations et courbe de progression.
- **Recherche** partout (Ctrl K ou /), sans accents nécessaires (« infirmiere » trouve « Infirmier·ère »).

Rien n’est envoyé sur Internet : réponses, CV et historique restent dans le navigateur (localStorage).

## Modifier le contenu

| Fichier | Contenu |
|---|---|
| `scenarios.js` | domaines, questions d’ouverture et de clôture, scénarios |
| `questions.js` | questions fréquentes et guides pratiques |
| `scenarios-plus.js`, `scenarios-plus2.js`, `scenarios-plus3.js`, `questions-plus.js` | domaines, scénarios et questions ajoutés ensuite |
| `guides-docs.js` | guides de rédaction des documents, avec modèles |
| `i18n.js` | tous les textes de l’interface, dans les trois langues |
| `personnages.js` | dessin des recruteurs, noms, tenues et décors |
| `atelier.js` | CV, lettre, vérification, papiers, conseils |
| `app.js` | navigation, recherche, simulation, analyse et bilan |

- **Ajouter un scénario** : copier un bloc de `SCENARIOS` ; `Q(question fr, en, vi, conseil fr, en, vi)` pour chaque question. Le recruteur est créé automatiquement à partir de l’`id`.
- **Ajouter une question fréquente** : copier un bloc `QF(...)` de `questions.js`.
- L’analyse est un repère automatique (mots-clés, longueur, chiffres), pas un jugement humain : elle ne comprend pas le sens des réponses.

## Mise en ligne

Publié sur GitHub Pages depuis le dépôt `entrevo` (branche `main`, dossier racine) :

```
git subtree split --prefix entrevo -b entrevo-pages
git push entrevo entrevo-pages:main
```
