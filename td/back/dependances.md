# Inventaire des dépendances (Cyclone DX)

## Estimation à la louche (avant de vérifier)
- Back (Spring) : ~20 dépendances
- Front (Angular) : ~50 dépendances

## Réalité – Back (CycloneDX, plugin org.cyclonedx.bom 3.4.0)
- Total : 114 composants (estimation : 20)
- Directes : 5 (webmvc, data-jpa, postgresql + 2 de test)
- Transitives : 109
- Constat : 5 lignes dans build.gradle → 114 bibliothèques embarquées

## Surprises – Back
- 31 modules Spring Boot pour 3 starters déclarés
- Serveur Tomcat embarqué (jamais déclaré explicitement)
- Log4j présent en transitive (cf. faille Log4Shell 2021) → intérêt du SBOM pour savoir si on est concerné
- 9 bibliothèques de test (JUnit, Mockito) dans l'inventaire

- Vérification Log4Shell : seulement log4j-api et log4j-to-slf4j 2.25.5, pas log4j-core → non concerné

## Réalité – Front (cyclonedx-npm 7.0.1, --flatten-components)

Commandes utilisées (dans td/front/films-app) :
- `npx @cyclonedx/cyclonedx-npm --flatten-components --output-file bom.json` (prod + dev)
- `npx @cyclonedx/cyclonedx-npm --flatten-components --omit dev --output-file bom-prod.json` (prod seule)

| | Estimation | Réalité |
|---|---|---|
| Total (prod + dev) | ~50 | 267 |
| Directes | — | 15 (8 prod + 7 dev) |
| Transitives | — | 252 |
| Réellement envoyées au navigateur (prod) | — | 10 |

Constat : sur 267 paquets, seulement 10 partent en production. Les ~257 autres servent
uniquement à construire et tester l'appli (compilateur, Angular CLI, outils de test),
mais ils doivent quand même être maintenus : une faille dans l'un d'eux peut compromettre
la machine du développeur ou la chaîne de build (attaque "supply chain").

## Surprises – Front

### Les 10 paquets de production
- 8 directes : Angular 22.2.1 (common, compiler, core, forms, platform-browser, router), rxjs 7.8.2, tslib 2.8.1
- 2 transitives inattendues : zod 4.6.5 et spec 1.1.0

### D'où vient zod ? (`npm ls zod`)
- @angular/forms → zod : c'est pour ça qu'il part en production
- @angular/cli → @modelcontextprotocol/server → zod : le CLI Angular embarque un serveur MCP
  (Model Context Protocol) pour assistants IA ! Jamais demandé, jamais soupçonné.
- "deduped" : une seule copie partagée, car tout le monde demande la même version

### Doublons de versions
- Vrais doublons (même paquet, plusieurs versions à maintenir) : vite x2, rolldown x2,
  source-map x2, convert-source-map x3, string-width x2, wrap-ansi x2…
- Faux doublons : "core" (x6) et "types" (x4) sont des paquets différents de scopes différents
  (@angular/core, @babel/core, @types/…)

## Comparaison Back / Front
| | Back (Spring) | Front (Angular) |
|---|---|---|
| Estimation | 20 | 50 |
| Total réel | 114 | 267 |
| Directes | 5 | 15 |
| En production | ~105 (presque tout part dans le .jar, sauf les libs de test) | 10 |

## Réflexion : une dépendance qui évite 15 lignes de code est-elle forcément une bonne idée ?

Non, pas forcément.

**Le coût caché** : une dépendance en entraîne d'autres. Dans notre appli :
- Back : 5 dépendances déclarées → 114 bibliothèques embarquées
- Front : 15 dépendances déclarées → 267 paquets, dont un serveur MCP pour IA jamais demandé

Chaque dépendance ajoute :
- de la surface d'attaque (ex. Log4Shell en 2021, présente via des transitives)
- de la maintenance (mises à jour, doublons de versions comme vite x2)
- du poids à télécharger (cf. séance 3 : 40 s de chargement en réseau lent)

**Exemple célèbre : left-pad (2016)** : un paquet npm de 11 lignes retiré par son auteur
a cassé des milliers de projets du jour au lendemain.

**Mais parfois c'est la bonne idée** : pour la cryptographie, la sécurité ou les dates,
une bibliothèque reconnue et maintenue est plus sûre que 15 lignes « maison ».

**Avant d'ajouter une dépendance, se demander** :
1. Combien de dépendances transitives elle amène ?
2. Est-elle maintenue activement, et par qui ?
3. Puis-je écrire simplement ce code moi-même ?

**Conclusion** : chaque dépendance crée une dépendance de maintenance.
Le SBOM (CycloneDX) permet de savoir ce qu'on embarque vraiment et de réagir vite
quand une faille est publiée.