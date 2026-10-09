# Bibliothèque de films

Application de gestion de films et d'acteurs (Spring Boot + Angular).

## Lancer le projet

1. Démarrer PostgreSQL (base `covid-db`, user `postgres`, mdp `admin`).

2. Lancer le back :
```
cd td/back
./gradlew bootRun
```

3. Lancer le front :
```
cd td/front/films-app
npm install
ng serve --proxy-config src/proxy.conf.json
```

4. Ouvrir http://localhost:4200

Le proxy redirige les appels `/api/*` vers le back sur le port 8080.

## Tags

- `td1` : API REST en mémoire
- `td2` : PostgreSQL + DTO + relation ManyToMany
- `td3` : Front Angular