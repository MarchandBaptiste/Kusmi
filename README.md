# Vitrine 3D - Kusmi Soda (Projet en cours)

Ce projet est un site vitrine interactif mettant en valeur un design de packaging de canette de soda réalisé lors d'un projet de première année à LA MANU. Développé en parallèle des projets de cours, ce site a pour but de pratiquer le développement web et d'intégrer la 3D au sein du navigateur pour sublimer la conception graphique de la canette.

> **Statut du projet :** En cours de développement. Actuellement, seul le Frontend est en place. La 3D est en cours d'intégration.

## Contexte du Produit

L'objectif initial du projet scolaire était de concevoir l'habillage d'une nouvelle gamme de sodas pour la marque Kusmi, destinée à acquérir une nouvelle cible de clientèle. Le projet d'origine incluait la création d'une étiquette au format "sleek", la vectorisation d'éléments graphiques, l'ajout des mentions nutritionnelles et du logo Triman.

Ce site donne vie à la conception 2D à travers un rendu 3D, mettant en scène l'identité du soda.

## Maquette Figma

La maquette du projet est disponible en ligne :
[Consulter la maquette Figma du projet Kusmi](https://www.figma.com/design/dOEZSn5lkMSoGduGhgRNIw/Kusmi?node-id=0-1&t=2s9Mxkv5w2OzEbyG-1)

## Stack Technique

* **Frontend :** HTML5, SCSS, JavaScript
* **Rendu 3D :** Three.js (pour la manipulation, l'éclairage et l'affichage du modèle 3D de la canette)

## Fonctionnalités

**Déjà implémentées :**

* Interface utilisateur vitrine responsive (HTML/SCSS).
* Scène 3D avec Three.js permettant d'observer la canette.

**À venir :**

* Animations de transition dynamiques entre les différentes saveurs de la gamme.

### Util
```bash
sass -w ./assets/style/sass/main.scss:./assets/style/css/main.css