# Zenith

Carte du ciel gratuite pour l'observation et l'astrophoto. Fonctionne sans internet une fois installée.

## Mise en ligne (environ 10 minutes, sur un ordinateur)

1. Crée un compte gratuit sur github.com, puis un dépôt **public** nommé `zenith`.
2. Dans le dépôt : **Settings > Pages > Source**, choisis **GitHub Actions**.
3. Décompresse le zip. Dans le dépôt : **Add file > Upload files**, glisse tout le contenu du dossier, puis **Commit changes**.
4. Vérifie que le fichier `.github/workflows/publier.yml` est présent. C'est un dossier caché : sur Mac, affiche-le avec Cmd+Maj+point. S'il manque, choisis **Add file > Create new file**, tape ce chemin comme nom et colle le contenu du fichier.
5. Attends la coche verte dans l'onglet **Actions**. L'app est à l'adresse `https://TON-NOM.github.io/zenith/`.

## Installation sur le téléphone

- iPhone : ouvre l'adresse dans Safari, puis Partager > Sur l'écran d'accueil.
- Android : ouvre l'adresse dans Chrome, puis menu > Installer l'application.

Ouvre l'app une fois avec internet, attends quelques secondes : elle est ensuite disponible hors ligne.

## Mises à jour automatiques

- Comètes : chaque jour, depuis le Minor Planet Center.
- Étoiles : environ 5 000, depuis d3-celestial (Olaf Frohn, licence BSD-3).
- Images : Digitized Sky Survey 2 (STScI, Palomar, UK Schmidt), couleurs et découpe par hips2fits, CDS Strasbourg. Usage non commercial seulement.
- Orbite de l'ISS : à chaque ouverture avec internet, depuis wheretheiss.at.

GitHub suspend la mise à jour quotidienne après 60 jours sans modification du dépôt. Pour la relancer : onglet **Actions > Publier Zenith > Enable workflow**.
