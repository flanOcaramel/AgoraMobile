# Agora Mobile - Application de gestion de jeux vidéo

## Fonctionnalités implémentées

### Authentification Firebase
- Connexion/inscription avec email et mot de passe
- Gestion de l'état d'authentification sur toutes les pages
- Redirection automatique vers la page de connexion si l'utilisateur n'est pas authentifié
- Bouton de déconnexion sur toutes les pages
- Persistance de session configurée pour fonctionner avec Expo

### Structure de données Firestore optimisée
Comme spécifié dans les requirements, nous avons évité les relations SQL classiques et utilisé une structure imbriquée pour minimiser le nombre de requêtes :

**Collection "jeux"** (remplace la table SQL jeu_video) :
```javascript
{
  refJeu: string,
  nom: string,
  prix: number,
  dateParution: string,
  genre: { idGenre: number, libGenre: string },
  pegi: { idPegi: number, ageLimite: number },
  plateforme: { idPlateforme: number, libPlateforme: string },
  marque: { idMarque: number, nomMarque: string }
}
```

**Autres collections simples** :
- genres: { idGenre: number, libGenre: string }
- marques: { idMarque: number, nomMarque: string }
- pegi: { idPegi: number, ageLimite: number }
- plateformes: { idPlateforme: number, libPlateforme: string }

### Écrans de l'application

1. **Connexion** (`screens/connexion.tsx`) :
   - Formulaire avec email et mot de passe
   - Validation des credentials via Firebase Auth
   - Redirection vers le menu en cas de succès

2. **Menu Principal** (`screens/menu.tsx`) :
   - Vérification de l'authentification en temps réel
   - Affichage de l'utilisateur connecté
   - Boutons d'accès à toutes les sections de gestion
   - Bouton de déconnexion sécurisé

3. **Gestion des Genres** (`screens/gererLesGenres.tsx`) :
   - Liste interactive des genres depuis Firestore
   - Cartes cliquables avec effet de toucher (TouchableOpacity)
   - Navigation vers le détail du genre
   - Bouton de déconnexion et retour au menu

4. **Détail Genre** (`screens/detailGenre.tsx`) :
   - Affichage du libellé et de l'ID du genre
   - Bouton de retour à la liste
   - Bouton de déconnexion

5. **Gestion des Jeux** (`screens/gererLesJeux.tsx`) :
   - Liste des jeux avec nom et prix
   - Cartes cliquables affichant toutes les informations nécessaires
   - Navigation vers le détail du jeu
   - Bouton de déconnexion et retour au menu

6. **Détail Jeu** (`screens/detailJeux.tsx`) :
   - Affichage complet : nom, prix, date, genre, PEGI, plateforme, marque
   - Tout affiché avec une seule requête grâce à la structure imbriquée
   - Bouton de retour à la liste
   - Bouton de déconnexion

7. **Gestion des Marques** (`screens/gererLesMarques.tsx`) :
   - Liste interactive des marques
   - Navigation vers le détail de la marque
   - Bouton de déconnexion et retour au menu

8. **Détail Marque** (`screens/detailMarques.tsx`) :
   - Affichage du nom et de l'ID de la marque
   - Bouton de retour à la liste
   - Bouton de déconnexion

9. **Gestion des PEGI** (`screens/gererLesPegi.tsx`) :
   - Liste des classifications PEGI
   - Navigation vers le détail du PEGI
   - Bouton de déconnexion et retour au menu

10. **Détail PEGI** (`screens/detailPegi.tsx`) :
    - Affichage de l'âge limite et de l'ID PEGI
    - Bouton de retour à la liste
    - Bouton de déconnexion

11. **Gestion des Plateformes** (`screens/gererLesPlateformes.tsx`) :
    - Liste interactive des plateformes
    - Navigation vers le détail de la plateforme
    - Bouton de déconnexion et retour au menu

12. **Détail Plateforme** (`screens/detailPlateformes.tsx`) :
    - Affichage du libellé et de l'ID de la plateforme
    - Bouton de retour à la liste
    - Bouton de déconnexion

### Installation et configuration

1. **Cloner le dépôt** :
   ```bash
   git clone <repository-url>
   cd agoramobile
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Configurer Firebase** :
   - Créez un projet Firebase sur [console.firebase.google.com](https://console.firebase.google.com/)
   - Activez l'authentification Email/Password
   - Activez Firestore Database
   - Ajoutez une application web à votre projet Firebase
   - Copiez vos paramètres de configuration dans `firebaseConfig.ts` (remplacez les valeurs actuelles)
   - Pour tester l'authentification, créez au moins un utilisateur dans l'onglet Authentication de Firebase Console

4. **Initialiser la base de données** (optionnel) :
   ```bash
   node setup-firebase.js
   ```
   Ce script ajoutera des données d'exemple pour tester l'application

5. **Lancer l'application** :
   ```bash
   npx expo start --clear
   ```
   Cela ouvrira automatiquement la version web comme demandé.

### Points techniques importants

- **Optimisation Firestore** : La structure imbriquée des documents "jeux" permet d'afficher tous les détails d'un jeu avec une seule requête Firestore, conformément aux bonnes pratiques NoSQL
- **Sécurité** : L'authentification est vérifiée sur chaque écran protégée, empêchant l'accès non autorisé même si quelqu'un tente de contourner la navigation
- **Expérience utilisateur** : Utilisation de TouchableOpacity pour un retour tactile visuel sur les éléments interactifs
- **Gestion d'état** : Utilisation de React hooks (useState, useEffect) pour gérer l'état des composants et les effets de cycle de vie
- **Navigation** : Stack navigation avec React Navigation pour une expérience fluide entre les écrans
- **Style cohérent** : Application uniforme des styles à travers tous les composants pour une apparence professionnelle

### Tester l'application

1. Lancez l'application avec `npx expo start --clear`
2. Sur l'écran de connexion, utilisez un compte Firebase valide (créé préalablement dans la console Firebase)
3. Une fois connecté, vous devriez voir votre email affiché dans le menu
4. Naviguez entre les différentes sections pour tester l'affichage des données depuis Firestore
5. Utilisez le bouton de déconnexion pour vous déconnecter et vérifier que vous êtes redirigé vers l'écran de connexion
6. Essayez d'accéder directement à une URL protégée (comme /pageGererLesJeux) pour vérifier que vous êtes bien redirigé vers la connexion

### Dépannage

- **Erreur d'authentification** : Vérifiez que l'authentification Email/Password est bien activée dans la console Firebase
- **Erreur de connexion à Firestore** : Vérifiez que votre configuration Firebase dans `firebaseConfig.ts` est correcte et que Firestore est activé
- **Problèmes de persistance** : En environnement web, la persistance de session devrait fonctionner correctement avec la configuration actuelle
- **Données non affichées** : Vérifiez que vos collections Firestore contiennent bien des documents et que les noms des champs correspondent exactement à ceux utilisés dans le code

L'application est maintenant prête à être utilisée avec une authentification sécurisée, une optimisation des requêtes Firestore et une expérience utilisateur cohérente à travers tous les écrans de gestion.

## Compte rendu

Ce projet a permis de mettre en place une application mobile complète utilisant React Native et Expo avec Firebase comme backend. Voici un résumé des accomplissements :

### Objectifs atteints
1. ✅ Authentification utilisateur sécurisée avec Firebase Auth
2. ✅ Optimisation de la structure de données Firestore pour minimiser les requêtes
3. ✅ Implémentation d'une navigation fluide entre tous les écrans
4. ✅ Création d'une interface utilisateur cohérente et professionnelle
5. ✅ Gestion de l'état d'authentification sur toutes les pages protégées
6. ✅ Structure de données NoSQL adaptée pour éviter les jointures coûteuses

### Technologies utilisées
- **Frontend** : React Native, Expo, React Navigation
- **Backend** : Firebase Firestore (NoSQL), Firebase Authentication
- **État** : React Hooks (useState, useEffect)
- **Stockage** : @react-native-async-storage/async-storage (pour la persistance)

### Structure de données optimisée
Au lieu d'utiliser une approche relationnelle traditionnelle avec des clés étrangères, nous avons opté pour une structure imbriquée dans Firestore :
- Chaque document "jeu" contient directement les données nécessaires genre, pegi, plateforme et marque
- Cela permet d'afficher tous les détails d'un jeu avec **une seule requête Firestore**
- Les autres collections (genres, marques, pegi, plateformes) restent simples pour les listes de gestion

### Fonctionnalités de sécurité
- Vérification de l'authentification en temps réel sur chaque écran protégé
- Redirection automatique vers la page de connexion en cas de déconnexion ou d'absence d'authentification
- Bouton de déconnexion disponible sur toutes les pages
- Utilisation de `navigation.replace()` pour empêcher le retour en arrière après déconnexion

### Expérience utilisateur
- Interface cohérente avec des styles uniformes
- Effets de toucher sur les éléments interactifs (TouchableOpacity)
- Navigation intuitive entre les écrans de gestion et de détail
- Retour automatique au menu principal depuis les écrans de détail

### Déploiement
L'application est configurée pour lancer automatiquement la version web avec `npx expo start --clear` grâce au script npm configuré dans package.json.

Ce projet démontre une bonne compréhension des principes de développement mobile moderne, de l'optimisation des bases de données NoSQL et de la mise en place d'une authentification sécurisée dans une application multi-écrans.