<p align="center">
  <a href="https://margauxkadilaurenson.fr">
    <img src="docs/banniere.webp" alt="Page d'accueil du site de Margaux Kadi Laurenson, sur ordinateur et sur mobile">
  </a>
</p>

<h1 align="center">Margaux Kadi Laurenson</h1>

<p align="center">
  Site vitrine d'une coach vocale et professeure de technique vocale.<br>
  Une page unique, statique et légère.
</p>

<p align="center">
  <a href="https://margauxkadilaurenson.fr"><strong>Voir le site en ligne →</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro_7-7d3473?logo=astro&logoColor=white" alt="Astro 7">
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-7d3473?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/TypeScript-7d3473?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/GitHub_Pages-7d3473?logo=github&logoColor=white" alt="GitHub Pages">
</p>

## Le projet

Margaux Kadi Laurenson est chanteuse, comédienne et coach vocale. Le site présente son parcours, ses cours de chant, la Technique du Chanteur Moderne et les témoignages de ses élèves, et permet de la contacter.

Trois priorités ont guidé le développement : **un chargement rapide, un bon référencement et un rendu soigné sur mobile**.

## Aperçu

<img src="docs/sections.webp" alt="Sections Témoignages, Qui je suis, Les cours de chant et Contact sur ordinateur">

<br>

<img src="docs/mobile.webp" alt="Menu, témoignages, cours de chant et formulaire de contact sur mobile">

## Points techniques

**Performance**
- 1,8 Ko de JavaScript maison (compressé), sans framework côté navigateur
- Photos en WebP, en plusieurs tailles : le navigateur choisit la bonne. La page complète passe ainsi de 2,7 Mo à 0,55 Mo sur mobile
- Portrait d'accueil chargé en priorité, les autres images au défilement

**Formulaire de contact sans serveur**
- Messages envoyés par l'API [Web3Forms](https://web3forms.com), sans quitter la page
- Anti-spam [hCaptcha](https://www.hcaptcha.com), chargé seulement quand le visiteur commence à remplir le formulaire
- Double envoi, coupure réseau, serveur muet, captcha bloqué : chaque cas a son message, avec un contact de secours

**Navigation**
- Menu mobile et carrousel de témoignages écrits en TypeScript, utilisables au clavier

**Référencement**
- HTML statique, balises OpenGraph, URL canonique et données structurées Schema.org
- Sitemap et `robots.txt` générés au build à partir du domaine configuré

**Déploiement continu**
- Chaque mise à jour de `main` est construite et publiée automatiquement

## Fonctionnement

```mermaid
flowchart LR
    subgraph Publication
        A[Code sur GitHub] --> B[GitHub Actions<br>build Astro] --> C[GitHub Pages]
    end
    C --> D([Visiteur])
    subgraph Contact
        E[Formulaire + hCaptcha] --> F[Web3Forms] --> G([Email à Margaux])
    end
    D --> E
```

## Structure

```text
src/
├── pages/
│   ├── index.astro        Page unique, assemble les sections
│   └── robots.txt.ts      robots.txt pointant vers le sitemap
├── layouts/Layout.astro   En-tête, navigation et référencement
├── components/
│   ├── Home.astro         Accueil
│   ├── Revues.astro       Carrousel de témoignages
│   ├── WhoAmI.astro       Qui je suis
│   ├── Lessons.astro      Les cours de chant
│   ├── TCM.astro          La Technique du Chanteur Moderne
│   ├── Contact.astro      Formulaire de contact
│   ├── NavLinks.astro     Lien du menu sur ordinateur
│   └── BurgerMenu.astro   Menu mobile
├── data/reviews.json      Témoignages
├── styles/global.css      Palette, polices et classes communes
└── assets/                Images, optimisées au build
public/                    Polices, favicons et domaine
docs/                      Visuels de ce README
```

## Identité visuelle

| | Couleur | Code |
|---|---|---|
| <img src="https://img.shields.io/badge/%20%20%20-601956" alt=""> | Prune | `#601956` |
| <img src="https://img.shields.io/badge/%20%20%20-7d3473" alt=""> | Violet | `#7d3473` |
| <img src="https://img.shields.io/badge/%20%20%20-b174b4" alt=""> | Rose | `#b174b4` |
| <img src="https://img.shields.io/badge/%20%20%20-992328" alt=""> | Rouge | `#992328` |
| <img src="https://img.shields.io/badge/%20%20%20-be3519" alt=""> | Vermillon | `#be3519` |
| <img src="https://img.shields.io/badge/%20%20%20-544135" alt=""> | Brun | `#544135` |
| <img src="https://img.shields.io/badge/%20%20%20-f8f1d3" alt=""> | Beige | `#f8f1d3` |

**Polices** : Lora pour les titres, Quicksand pour le texte, Letteria Pro Script pour les accents manuscrits.

## Lancer le projet

Il faut [Node 24](https://nodejs.org) et [Yarn 1](https://classic.yarnpkg.com).

```sh
nvm use        # version de Node indiquée dans .nvmrc
yarn install
yarn dev       # http://localhost:4321
```

| Commande | Rôle |
|---|---|
| `yarn dev` | Serveur de développement |
| `yarn build` | Build de production dans `dist/` |
| `yarn preview` | Aperçu du build |

Pour que le formulaire fonctionne, crée un fichier `.env` à la racine avec une clé [Web3Forms](https://web3forms.com) :

```sh
PUBLIC_WEB3FORMS_KEY=ta-cle
```

<details>
<summary><strong>Tester le formulaire sans envoyer de message</strong></summary>

<br>

Remplis le formulaire, coche la case anti-robot, colle **une** de ces lignes dans la console du navigateur, puis clique sur « Envoyer ». `✅ ENVOI SIMULÉ` doit apparaître dans la console : **sinon, un vrai message est parti**. Recharge la page pour revenir à la normale.

```js
// Envoi réussi
top.fetch = async () => { console.log("✅ ENVOI SIMULÉ"); return new Response('{"success":true}', { status: 200 }) }

// Trop de messages (remplacer 429 par 500 pour une erreur serveur)
top.fetch = async () => { console.log("✅ ENVOI SIMULÉ"); return new Response('{}', { status: 429 }) }

// Réseau coupé
top.fetch = async () => { console.log("✅ ENVOI SIMULÉ"); throw new TypeError("Failed to fetch") }

// Pas de réponse (message au bout de 15 s)
top.fetch = (url, { signal }) => { console.log("✅ ENVOI SIMULÉ"); return new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason))) }
```

</details>

## Auteur

Développé par [Guillaume Beuriot](https://github.com/BeuriotG).
