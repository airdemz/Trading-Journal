# Trading Journal — Guide d'installation

## Prérequis
- Node.js 18+ installé → https://nodejs.org
- Un compte GitHub gratuit → https://github.com
- Un compte Vercel gratuit → https://vercel.com

---

## Étape 1 — Lancer en local

```bash
# Dézipper le projet, puis dans le dossier :
npm install
npm run dev
```

Ouvre http://localhost:5173 dans ton navigateur. C'est ton app !

---

## Étape 2 — Mettre en ligne (Vercel, gratuit)

### 2a. Créer un repo GitHub
1. Va sur github.com → New repository → nomme-le `trading-journal`
2. Dans le dossier du projet :
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/trading-journal.git
git push -u origin main
```

### 2b. Déployer sur Vercel
1. Va sur vercel.com → "Add New Project"
2. Connecte ton GitHub et sélectionne `trading-journal`
3. Laisse les paramètres par défaut (Vercel détecte Vite automatiquement)
4. Clique "Deploy"

Ton app est en ligne à une URL du type `trading-journal-xxx.vercel.app` !

---

## Étape 3 — Modifier avec Claude Code

```bash
# Installe Claude Code
npm install -g @anthropic-ai/claude-code

# Dans le dossier du projet
claude
```

Tu peux alors dire à Claude : "Ajoute une section calendrier économique" ou 
"Modifie la couleur du dashboard" — Claude modifie directement tes fichiers.

Après chaque modification :
```bash
git add .
git commit -m "Description du changement"
git push
```
Vercel redéploie automatiquement en 30 secondes.

---

## Structure du projet

```
trading-journal/
├── src/
│   ├── App.jsx           → Navigation principale
│   ├── main.jsx          → Point d'entrée
│   ├── index.css         → Styles globaux
│   ├── lib/
│   │   └── state.js      → Gestion des données + localStorage
│   ├── components/
│   │   └── UI.jsx        → Composants réutilisables (Card, Btn, etc.)
│   └── pages/
│       ├── Dashboard.jsx → Page dashboard + equity
│       ├── Accounts.jsx  → Comptes PF + trades
│       ├── Gym.jsx       → Salle + mensurations
│       └── Other.jsx     → Objectifs, Tréso, Coach IA
├── index.html
├── package.json
└── vite.config.js
```

---

## Sauvegarde des données

Les données sont sauvegardées automatiquement dans le **localStorage** de ton navigateur.

Pour sauvegarder définitivement ou transférer :
- Clique **💾 Export** dans l'app → génère un fichier JSON
- Clique **📂 Import** pour recharger un fichier sauvegardé

---

## Pour aller plus loin (optionnel)

Si tu veux accéder à tes données depuis plusieurs appareils :
- **Supabase** (gratuit) : base de données cloud → supabase.com
- Claude Code peut intégrer Supabase en quelques minutes

---

## Aide rapide

Quelque chose ne marche pas ? Envoie le message d'erreur à Claude et 
décris ce que tu voulais faire — il corrigera directement dans les fichiers.
