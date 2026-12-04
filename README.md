# Maquettes de page d'accueil, refonte de mcaimmo.fr (version 2, couleurs douces)

Trois maquettes HTML autonomes, créées le 4 décembre 2026, après le retour de MCA Immo sur la première série (dossier `mca-immo-maquettes`, non modifié).

(c) Axel Caron 2026. Proposition non contractuelle. Textes et photos de l'équipe : MCA Immo. Photos d'intérieurs : Unsplash.

## Retour de la cliente (04/12/2026)

- Aime les fonctionnalités de la maquette 2 « Simulation ».
- Trouve le design trop foncé, veut des couleurs plus douces.
- Référence d'ambiance : le site d'un confrère, IN&FI Crédits (inspiration libre : fonds clairs, pastels, photos de vie, rien de copié).

## Ouvrir

- `index.html` : page de choix avec les trois aperçus.
- `maquette-1-douceur.html` : fond lin, grande photo arrondie avec le simulateur posé dessus, services en tuiles pastel, chiffres clés, parcours, cabinet et secteur, avis, contact. Police DM Sans.
- `maquette-2-serenite.html` : DM Sans et écriture manuscrite (Just Another Hand), bandeau « Quel est votre projet ? » relié au simulateur, taux du mois en grands chiffres, simulateur à grande mensualité, engagements, carte du secteur, témoignages, actualités, contact.
- `maquette-3-simulation-douce.html` : structure de la maquette 2 « Simulation » de la première série (simulateur à côté du titre, parcours en 4 étapes, assurance emprunteur, services en accordéon, secteur, avis avec barres, contact), en couleurs douces et écriture manuscrite, avec les taux du mois en grands chiffres.

Paramètres d'adresse : `?nobar=1` masque la barre jaune (captures), `?static=1` affiche tout sans animation.

## Décisions

- Les trois reprennent les fonctionnalités de « Simulation » : simulateur dès l'arrivée, parcours en 4 étapes, 4 services, secteur autour de Mouy, avis, formulaire de rappel.
- Logo inchangé (bleu marine et jaune). Le bleu marine sert aux titres et aux boutons, jamais en grand aplat.
- Simulateur fait maison, sans service extérieur, présenté comme indicatif. La maquette 3 ajoute des boutons de projet qui préréglent montant et durée.
- Témoignages : vrais avis du site, signés prénom + initiale.
- Pas de nom de famille dans l'adresse en ligne.

## Fichiers

- `assets/img/` : logo, portraits, dossier, actualités (MCA Immo) + couple-cuisine, salon-clair, fauteuil-jaune, maison-cles, appartement (Unsplash).
- `assets/barre.css` : barre jaune inter-maquettes (Sylvain, non modifiée).
- `assets/commun.js` : barre, apparitions, menu mobile, formulaires factices, simulateur (+ choix du projet, graphique, remplissage des curseurs).
- `apercus/` : captures 1440 px et 390 px pour l'index.

## Contrôles faits

- Captures à 1440 px et 390 px des trois maquettes et de l'index.
- Aucun tiret long dans les fichiers.
- Formulaires : rien n'est envoyé (message « Maquette : rien n'est envoyé »).

Tous les textes viennent du site actuel mcaimmo.fr, sauf les taux du mois (rubrique proposée, chiffres fictifs).
