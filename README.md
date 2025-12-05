# 🌊 Nuit de l'Info 2025 - Le Village Numérique Résistant

## 📋 Description du Projet

Application web interactive développée pour la **Nuit de l'Info 2025**, mettant en scène un village numérique résistant face aux défis environnementaux et technologiques. Le projet combine design moderne, animations fluides et une fonctionnalité cachée ludique pour engager les utilisateurs.

### 🎯 Objectifs

- Sensibiliser aux enjeux environnementaux et numériques
- Créer une expérience utilisateur immersive et engageante
- Démontrer l'utilisation de technologies web modernes (Angular, TailwindCSS)
- Intégrer un élément ludique caché pour récompenser l'exploration

## ✨ Fonctionnalités

### 🌟 Fonctionnalités Principales

- **Interface Moderne**: Design responsive avec TailwindCSS
- **Navigation Intuitive**: Menu de navigation fluide
- **Section Hero**: Page d'accueil accueillante et informative
- **Thème Cohérent**: Palette de couleurs inspirée de la nature et de la résistance

### 🎮 Fonctionnalité Cachée - Snake Game

Un jeu Snake entièrement fonctionnel est caché dans l'application !

**🔓 Comment l'activer :**

Tapez le **code Konami** sur votre clavier :
```
↑ ↑ ↓ ↓ ← → ← → B A
```

Une fois activé, le jeu Snake apparaîtra en overlay sur l'application. Profitez-en !

## 🚀 Installation et Lancement

### Prérequis

- **Node.js** (version 14.x ou supérieure)
- **npm** (version 6.x ou supérieure)
- **Angular CLI** (version 13.3.11)

### Installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/VOTRE_USERNAME/nuit_info_2025.git
   cd nuit_info_2025
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

### Lancement du Serveur de Développement

```bash
npm start
```

ou

```bash
ng serve
```

L'application sera accessible sur **http://localhost:4200/**

Le serveur se rechargera automatiquement si vous modifiez les fichiers sources.

## 🏗️ Build de Production

Pour créer un build de production :

```bash
npm run build
```

Les fichiers de build seront générés dans le répertoire `dist/`.

## 🛠️ Technologies Utilisées

- **Framework**: Angular 13.3.0
- **Langage**: TypeScript 4.6.2
- **Styling**: TailwindCSS 3.4.18
- **Build Tool**: Angular CLI 13.3.11
- **Reactive Programming**: RxJS 7.5.0

## 📁 Structure du Projet

```
nuit_info_2025/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── hero/          # Composant de la section hero
│   │   │   └── snake-game/    # Composant du jeu Snake caché
│   │   ├── app.component.ts   # Composant principal avec logique Konami
│   │   ├── app.component.html # Template principal
│   │   └── app.module.ts      # Module principal
│   ├── assets/                # Ressources statiques
│   └── styles.css             # Styles globaux
├── tailwind.config.js         # Configuration TailwindCSS
└── package.json               # Dépendances du projet
```

## 🎨 Palette de Couleurs

Le projet utilise une palette de couleurs personnalisée inspirée de la nature :

- **Vert Principal** (`nird-green`): #4A7C59
- **Vert Foncé** (`nird-darkGreen`): #2F5233
- **Beige/Papier** (`nird-paper`): #F5E6D3
- **Texte** (`nird-text`): #2C3E50

## 🧪 Tests

Pour exécuter les tests unitaires :

```bash
npm test
```

Les tests sont exécutés via [Karma](https://karma-runner.github.io).

## 👥 Équipe

Projet développé dans le cadre de la **Nuit de l'Info 2025**.

## 📝 Licence

Ce projet est développé pour la Nuit de l'Info 2025.

## 🎯 Pour le Jury

### Points Clés à Évaluer

1. **Design & UX**: Interface moderne et responsive avec TailwindCSS
2. **Code Quality**: Architecture Angular propre et maintenable
3. **Innovation**: Jeu Snake caché activé par le code Konami
4. **Thématique**: Respect du thème "Village Numérique Résistant"

### Activation du Jeu Caché

**Important pour le jury** : N'oubliez pas de tester le jeu Snake caché !

Tapez le code Konami : `↑ ↑ ↓ ↓ ← → ← → B A`

---

**Développé avec ❤️ pour la Nuit de l'Info 2025**
