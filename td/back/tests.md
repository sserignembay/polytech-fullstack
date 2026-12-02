#	Famille	Test	Pourquoi ce test
1	API	GET /films renvoie 200 et une liste	C'est le cœur de l'appli, et l'endpoint qu'on va modifier pour la pagination
2	API	POST /films sans titre renvoie 400	Protège la validation : on ne doit pas enregistrer de données invalides en base
3	Intégration	Associer un acteur à un film puis relire le film avec ses acteurs	La relation ManyToMany est la partie la plus fragile du back
4	Unitaire	Conversion Film → FilmDetailDto	Rapide, et ça protège le format que le front attend
5	E2E	Ajouter un film via le formulaire et le retrouver dans la liste	Un seul test qui vérifie que front, back et base fonctionnent ensemble, comme pour un vrai utilisateur



## Résultats du test d'API (généré par IA, relu et vérifié)
- Test 1 GET /films → 200 : ✅ passe
- Test 2 POST /films sans titre → 400 : ❌ échoue
  - Erreur obtenue : DataIntegrityViolationException → erreur 500
  - Cause : pas de validation dans createFilm, c'est la base qui refuse le titre null
  - Le test a révélé un vrai défaut

  ## Correction
- Ajout d'une vérification du titre dans createFilm → 400 si titre absent ou vide
- Choix : 3 lignes de code plutôt qu'une nouvelle dépendance (spring-boot-starter-validation)
- Résultat : les 2 tests passent ✅ (cycle rouge → correction → vert)