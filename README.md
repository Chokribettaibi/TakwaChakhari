# Takwa Chakhari
`npm install`, `npm run dev`, `npm run build`, `npm run preview`.

## Contenu (ajouter = créer un fichier, supprimer = l'effacer, modifier = l'éditer)
- Cours : `src/content/courses/<niveau>/mathematiques/<chapitre>/course.json`
- Exercices : `src/content/exercises/<niveau>/<chapitre>/exercise-02.json`
- Examens : `src/content/exams/<niveau>/devoir-synthese-01.json`

Copiez un fichier existant. Formules entre `$...$` (doublez les `\` en JSON).
Questions : `type` = `qcm` (avec `choices`), `vf`, `texte` ou `redaction` (auto-évaluée) ; `answer`, `points`, `hint`, `correction`, `graph`, `image` (fichier dans `public/`).

## Nouveaux graphiques
`graph` : `{"type":"polynome","coeffs":[c0,c1,c2]}`, `{"type":"sin"}` ou `{"type":"triangle"}`.
Autre figure : `<Board box={[-5,5,5,-5]} setup={b=>b.create(...)}/>` (voir `src/components/ui.jsx`).

L'Espace Élève est une démonstration (sessionStorage), sans sécurité réelle.
En ligne (GitHub Pages compris) : publiez le contenu de `dist/`. Ouvrir `index.html` par double-clic ne fonctionne pas : utilisez `npm run dev`.
