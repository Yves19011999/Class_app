# Construire Classe.apk sans ordinateur

Cette version contient un projet Android Capacitor et un workflow GitHub Actions.

## Méthode recommandée depuis un téléphone

1. Crée un dépôt GitHub depuis le navigateur de ton téléphone.
2. Envoie tous les fichiers de ce ZIP dans le dépôt.
3. Ouvre l'onglet **Actions**.
4. Sélectionne **Build Classe APK**.
5. Appuie sur **Run workflow**.
6. Attends la fin de la compilation.
7. Ouvre l'exécution terminée puis télécharge l'artefact **Classe-Android-release**.
8. Extrais `app-release.apk` et installe-le sur Android.

## Important

- Android peut demander d'autoriser l'installation d'applications provenant du navigateur/fichiers.
- Pour une publication Play Store, il faudra ensuite générer une version signée avec une clé de signature et préparer la fiche Play Store.
- L'APK release utilise les secrets GitHub Actions lorsqu'ils sont configurés. Sinon, le workflow génère une clé CI temporaire afin de produire un APK installable ; cette clé étant recréée à chaque build, une telle APK ne pourra pas remplacer une installation signée avec une autre clé. Ne jamais intégrer un keystore ou un mot de passe dans le dépôt.
- Le build déclare `CAMERA` (photo d’élève) et `POST_NOTIFICATIONS` (rappels de séance). Les rappels sont désormais planifiés nativement sur Android pour fonctionner même lorsque l’application est fermée. Aucun accès général au stockage Android n’est demandé : les données restent dans IndexedDB et les fichiers sont choisis via le sélecteur système.
- Les nouvelles installations démarrent sans données préchargées : crée tes classes depuis le bouton visible dans l’écran Élèves.
- Pour préserver les données, utilise « Réglages → Sauvegarder et vérifier la mise à jour » avant une mise à jour PWA. Les APK utilisent une signature stable et un versionCode croissant lorsque les secrets de signature GitHub sont configurés.

## Identité Android

- Nom : Classe
- Application ID : `com.classe.gestion`
- Version : 4.9.22
