##  Installation

```bash
# Cloner le dépôt
git clone https://github.com/<votre-username>/leclerc-library-api.git
cd leclerc-library-api

# Installer les dépendances
npm install

Création du fichier .env (obligatoire)
À la racine du projet (là où se trouve server.js), créez un fichier .env avec le contenu suivant :

env
PORT=5000
MONGO_URI=votre_chaine_de_connexion_mongodb
JWT_SECRET=une_phrase_longue_et_secrete_d_au_moins_32_caracteres




##   Tests avec Postman (exemples concrets)

1. Inscription d’un utilisateur
Méthode : POST
URL : http://localhost:5000/api/auth/register

Headers :
Content-Type: application/json
Body (raw JSON) :

json
{
  "email": "user1@example.com",
  "password": "123456"
}
👉 Copiez la valeur token (elle servira pour les requêtes protégées).


2. Connexion (obtenir un token)
Méthode : POST
URL : http://localhost:5000/api/auth/login
Headers : Content-Type: application/json
Body :
json
{
  "email": "user1@example.com",
  "password": "123456"
}
Réponse (status 200) : identique à l’inscription.



3. Créer un livre (authentification requise)
Méthode : POST
URL : http://localhost:5000/api/books
Headers :
Content-Type: application/json
Authorization: Bearer <votre_token> (remplacez <votre_token> par le token copié)
Body :

json
{
  "title": "Le Petit Prince",
  "author": "Antoine de Saint-Exupéry",
  "isbn": "9782070612758",
  "description": "Un classique"
}
👉 Notez l’_id du livre (ex: 65f1a2b3c4d5e6f7a8b9c0e2) pour les requêtes suivantes.



4. Lister tous les livres (public – sans token)
Méthode : GET
URL : http://localhost:5000/api/books
Headers : aucun
Réponse (status 200) :
json



5. Récupérer un livre par son ID (public)
Méthode : GET
URL : http://localhost:5000/api/books/65f1a2b3c4d5e6f7a8b9c0e2 (remplacez par l’ID réel)
Réponse (status 200) : l’objet du livre.




6. Mettre à jour un livre (propriétaire uniquement)
Méthode : PUT
URL : http://localhost:5000/api/books/65f1a2b3c4d5e6f7a8b9c0e2
Headers :
Content-Type: application/json
Authorization: Bearer <votre_token>
Body (exemple) :
json
{
  "title": "Le Petit Prince (édition révisée)"
}

Réponse (status 200) : le livre mis à jour.




7. Supprimer un livre (propriétaire)
Méthode : DELETE
URL : http://localhost:5000/api/books/65f1a2b3c4d5e6f7a8b9c0e2
Headers : Authorization: Bearer <votre_token>
Réponse (status 200) :

json
{
  "success": true,
  "message": "Livre supprimé avec succès"
}



8. Tester les permissions (non propriétaire)
Créez un deuxième utilisateur (ex: user2@example.com) avec la requête Inscription.
Connectez-vous avec ce deuxième utilisateur pour obtenir son token.
Essayez de modifier le livre du premier utilisateur en utilisant le token du deuxième.
Réponse attendue (status 403) :

json
{
  "message": "Non autorisé"
}
Même test pour la suppression.



9. Tester le rôle administrateur
Passez un utilisateur en admin :
Allez dans MongoDB Atlas (ou Compass).
Dans la base leclerc_library, collection users.
Modifiez le document de l’utilisateur souhaité (ex: user1).
Changez le champ role de "user" à "admin". Sauvegardez.
Connectez-vous avec cet utilisateur (obtenez son token).
Avec ce token admin, vous pouvez modifier ou supprimer n’importe quel livre, même ceux des autres utilisateurs.
Exemple de modification d’un livre appartenant à un autre utilisateur :
La requête est identique à l’étape 6, mais le token est celui de l’admin.
Réponse : status 200 (succès).