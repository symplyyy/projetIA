# TimeTravel Agency — Webapp Interactive

Webapp moderne pour une agence de voyage temporel de luxe (fictive), mettant en scène
3 destinations : **🗼 Paris 1889**, **🦕 Crétacé -65M**, **🖼️ Florence 1504**.
Les visuels et le teaser proviennent du premier projet TimeTravel Agency.

> 👥 **Équipe :** _Prénom NOM · Prénom NOM · Prénom NOM · Prénom NOM_
> _(à compléter — chaque membre dépose le même rendu sur Moodle)_

## 🛠️ Stack technique
- **React 18** + **Vite** (build ultra-rapide)
- **Tailwind CSS** (thème sombre + accents dorés, responsive mobile-first)
- **Framer Motion** (animations au scroll, transitions, micro-interactions)
- **lucide-react** (icônes)
- **API Google Gemini** (`gemini-2.5-flash`) pour le chatbot

## ✨ Features implémentées
- **Hero immersif** avec vidéo de fond (le teaser du projet 1) + titres animés
- **Galerie des 3 destinations** : cards interactives au survol + modale détaillée
  (prix, durée, temps forts, description) — images en lazy loading
- **Chatbot IA conversationnel** (widget flottant bas-droite) : conseille, donne les prix,
  répond à la FAQ. Propulsé par Gemini, avec **fallback local** si pas de clé
- **Quiz de recommandation personnalisée** (Exercice optionnel 3.2) : 4 questions →
  algorithme de scoring → destination idéale avec explication
- **Formulaire de réservation** (optionnel) : sélection destination + dates, **validation
  automatisée** (email, date future, champs requis), écran de confirmation
- **Section agence** + **footer** complet
- **Animations subtiles** : fade-in au scroll, hover sur les cards, transitions de modale/quiz

## 🤖 IA utilisées (transparence)
- **Code** : généré et itéré avec Claude (Anthropic) en vibe coding
- **Chatbot** : Google **Gemini 2.5 Flash** via API
- **Visuels** : générés avec **Google Gemini (Nano Banana)** — projet 1
- **Teaser / voix-off** : pipeline `ffmpeg` + synthèse vocale macOS — projet 1

## 🚀 Installation & lancement
```bash
npm install
cp .env.example .env.local   # (optionnel) collez votre clé Gemini dans .env.local
npm run dev                  # http://localhost:5173
npm run build                # build de production dans dist/
```

### Chatbot — clé API (optionnelle)
Le chatbot fonctionne **sans clé** (répondeur local intelligent). Pour activer la **vraie IA
Gemini**, ajoutez dans `.env.local` :
```
VITE_GEMINI_API_KEY=votre_cle
```
Clé gratuite : https://aistudio.google.com/apikey
> ⚠️ Côté client, la clé est visible dans le bundle. En production, proxifiez-la via une
> fonction serverless (Vercel/Netlify Functions).

## 🌐 Déploiement (Vercel — recommandé)
1. Poussez le dossier `webapp/` sur un repo GitHub.
2. Sur [vercel.com](https://vercel.com) → **New Project** → importez le repo.
3. Framework détecté : **Vite**. Build : `npm run build`. Output : `dist`.
4. (Optionnel) Ajoutez la variable d'environnement `VITE_GEMINI_API_KEY`.
5. **Deploy** → URL publique générée automatiquement.

Alternative drag & drop : `npm run build` puis glissez le dossier `dist/` sur
[app.netlify.com/drop](https://app.netlify.com/drop).

## 📄 Licence
Projet pédagogique — M1/M2 Digital & IA. Univers et tarifs fictifs.
