# Formation React : 1 exercice par jour (≈ 45 min)

**Projet fil rouge : « Ma Bibliothèque »** — une app pour suivre les livres que tu veux lire, lis, et as lus (ajout, filtre, notes, sauvegarde).
Chaque jour ajoute une brique. À la fin (jour 14) tu as une vraie app déployée.

**Règles du jeu**
- Tu tapes le code toi-même (pas de copier-coller) : c'est comme ça que ça rentre.
- Chaque jour : lire la notion (10 min) → faire l'exercice (30 min) → cocher le « critère de réussite ».
- Bloquée ? Demande-moi dans Claude Code : « explique-moi le jour 5 » ou « corrige mon code ».
- Un dossier de projet unique : `ma-bibliotheque/` (créé au jour 1).

Prérequis : Node 22 et npm sont déjà installés ✅

---

## Semaine 1 — Les bases

### Jour 1 — Créer le projet et comprendre ce qu'on voit
**Notion** : React = des *composants* (fonctions qui renvoient du JSX). Vite = l'outil qui lance le projet.
**Exercice**
```bash
cd ~/projets/react
npm create vite@latest ma-bibliotheque -- --template react
cd ma-bibliotheque && npm install && npm run dev
```
1. Ouvre l'adresse affichée (http://localhost:5173).
2. Vide `src/App.jsx` pour ne garder que un `<h1>Ma Bibliothèque</h1>`. Supprime `App.css` et le contenu de `index.css`.
3. Repère le rôle de `index.html`, `main.jsx`, `App.jsx`.

**Critère de réussite** : la page affiche ton titre, et si tu changes le texte, la page se met à jour toute seule.

### Jour 2 — JSX et composants
**Notion** : JSX = du HTML dans du JavaScript. `{}` pour insérer du JS. `className` au lieu de `class`. Un composant = une fonction avec une majuscule.
**Exercice** : crée `src/components/Header.jsx` (titre + sous-titre) et `src/components/Footer.jsx`. Affiche-les dans `App`.
**Critère** : `App` contient `<Header />`, du contenu, `<Footer />`. Tu sais expliquer pourquoi `export default` est nécessaire.

### Jour 3 — Props
**Notion** : les props sont les « paramètres » d'un composant : `<Livre titre="Dune" auteur="Herbert" />`.
**Exercice** : crée `Livre.jsx` qui reçoit `titre`, `auteur`, `annee` et les affiche dans une « carte ». Affiche 3 livres en dur dans `App`.
**Critère** : un même composant, 3 affichages différents.

### Jour 4 — Listes et `key`
**Notion** : `.map()` pour afficher un tableau ; `key` unique sur chaque élément.
**Exercice** : mets 6 livres dans un tableau d'objets (`id`, `titre`, `auteur`, `statut`). Affiche-les avec `.map()` et `<Livre />`.
**Critère** : aucun warning « key » dans la console du navigateur (F12).

### Jour 5 — Rendu conditionnel et style
**Notion** : `condition && <X/>`, ternaire `a ? b : c`.
**Exercice** : affiche un badge coloré selon le `statut` (« À lire », « En cours », « Lu »). Si la liste est vide, affiche « Aucun livre ». Mets un peu de CSS (fichier `.css` importé).
**Critère** : 3 statuts = 3 couleurs ; vider le tableau affiche le message.

### Jour 6 — État avec `useState`
**Notion** : l'état = la mémoire du composant. Changer l'état re-rend l'affichage.
**Exercice** : ajoute à chaque livre un bouton « J'ai lu ce livre » qui passe son statut à « Lu ». La liste des livres devient un `useState` dans `App`.
**Critère** : cliquer change l'affichage sans recharger. Tu sais pourquoi on ne modifie jamais le tableau directement (`push`) mais qu'on en crée un nouveau (`map`, `filter`, `[...]`).

### Jour 7 — Révision : mini-compteur de pages
**Exercice sans aide** : un composant `Progression` avec boutons `+10 pages` / `−10 pages` (jamais en dessous de 0 ni au-dessus du total) et une barre de progression.
**Critère** : le faire en moins de 30 min sans regarder les jours précédents. Sinon, refais les jours 3 et 6.

---

## Semaine 2 — Une vraie application

### Jour 8 — Formulaires (composants contrôlés)
**Notion** : `<input value={x} onChange={...}>` ; `onSubmit` + `e.preventDefault()`.
**Exercice** : formulaire « Ajouter un livre » (titre, auteur, statut via `<select>`). À la soumission, le livre apparaît dans la liste, le formulaire se vide.
**Critère** : impossible d'ajouter un livre sans titre.

### Jour 9 — Remonter l'état (« lifting state up »)
**Notion** : les données vivent dans le parent ; les enfants reçoivent des fonctions en props (`onAjouter`, `onSupprimer`).
**Exercice** : ajoute un bouton « Supprimer » sur chaque livre. `App` garde l'état ; `Formulaire` et `Livre` appellent des fonctions reçues en props.
**Critère** : ajout et suppression fonctionnent, `Livre` ne contient aucun `useState` de liste.

### Jour 10 — Filtres et recherche
**Notion** : une valeur *dérivée* se calcule pendant le rendu, pas besoin d'un 2ᵉ état.
**Exercice** : barre de recherche (titre/auteur) + boutons de filtre par statut. Affiche « 3 livres sur 8 ».
**Critère** : filtres combinables avec la recherche.

### Jour 11 — `useEffect` et `localStorage`
**Notion** : `useEffect` = faire quelque chose *après* l'affichage (sauvegarde, appel réseau). Tableau de dépendances.
**Exercice** : sauvegarde la liste dans `localStorage` et recharge-la au démarrage (initialisation paresseuse de `useState`).
**Critère** : F5 ne fait pas perdre les livres.

### Jour 12 — Appel d'API
**Notion** : `fetch` dans un `useEffect`, états `chargement` / `erreur`.
**Exercice** : bouton « Chercher le livre » qui interroge l'API Open Library (`https://openlibrary.org/search.json?q=dune`) et propose des résultats à ajouter.
**Critère** : message « Chargement… » puis résultats ; message d'erreur propre si le réseau est coupé.

### Jour 13 — Composants propres et hook personnalisé
**Notion** : extraire de la logique réutilisable dans un hook `useLocalStorage`.
**Exercice** : refactore : `useLocalStorage(cle, valeurInitiale)`, dossiers `components/` et `hooks/`, composants petits. Ajoute une note (⭐ 1-5) par livre.
**Critère** : `App.jsx` fait moins de 60 lignes.

### Jour 14 — Mise en ligne
**Exercice**
```bash
npm run build
```
Déploie le dossier `dist/` sur Netlify, Vercel ou GitHub Pages. Écris un petit README.
**Critère** : une URL publique que tu peux montrer.

---

## Après les 14 jours (pistes)
- React Router (plusieurs pages), `useReducer`, Context
- TypeScript, tests (Vitest + Testing Library)
- Refaire le projet en changeant le thème (films, recettes, budget…)

## Suivi
| Jour | Fait | Difficulté (1-5) | Notes |
|------|------|------------------|-------|
| 1 | ☐ | | |
| 2 | ☐ | | |
| 3 | ☐ | | |
| 4 | ☐ | | |
| 5 | ☐ | | |
| 6 | ☐ | | |
| 7 | ☐ | | |
| 8 | ☐ | | |
| 9 | ☐ | | |
| 10 | ☐ | | |
| 11 | ☐ | | |
| 12 | ☐ | | |
| 13 | ☐ | | |
| 14 | ☐ | | |
