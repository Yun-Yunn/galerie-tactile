📘 Galerie d’images tactile – FOAD CDWFS 2025

Auteur : Pupin Emilien

🎯 Objectif

Créer une galerie d’images interactive utilisant Hammer.js pour la navigation tactile et les interactions gestuelles.
L’application permet de naviguer entre plusieurs images, de zoomer, et de réinitialiser la vue de manière fluide.

🧩 Fonctionnalités principales

👉 Swipe gauche / droite : passer à l’image suivante ou précédente.
👆 Double tap : réinitialiser le zoom.
🖱️ Molette de la souris : zoomer ou dézoomer, centré sur la position du curseur.

🧰 Technologies utilisées

HTML
CSS
TypeScript
Hammer.js (via CDN)

⚙️ Installation et utilisation

Ouvre le projet dans ton éditeur.
Compile le TypeScript :
npx tsc

Lance le projet avec Live Server (ou un autre serveur local).
Teste les gestes tactiles ou la molette de la souris pour zoomer.

⚙️ Pourquoi il y a un fichier script.ts et un script.js ?

Le fichier script.ts est celui que je développe et maintiens.
C’est du TypeScript, un langage qui ajoute :

du typage statique (vérification des types avant exécution),

des classes plus robustes,

et une meilleure lisibilité et sécurité du code.

Mais le navigateur ne comprend pas le TypeScript directement.
➡️ Il ne peut exécuter que du JavaScript pur.