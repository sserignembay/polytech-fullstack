# Votre application est-elle patchable ?

Scénario : une CVE critique arrive demain matin. Peut-on la corriger rapidement et sereinement ?

## Cas réel rencontré : zod (front)
- Dépendance transitive repérée dans le SBOM CycloneDX : zod 4.6.5
  (via @angular/forms → part en production, et via @angular/cli → serveur MCP)
- `npm audit` : zod < 4.6.6 → vulnérabilité HIGH (GHSA-mrhx-c7xc-m3w5,
  épuisement mémoire / déni de service)

## Bilan question par question

| Question | Réponse | Preuve | Verdict |
|---|---|---|---|
| Connaissons-nous nos dépendances ? | Oui : 114 (back) + 267 (front) | SBOM CycloneDX | ✅ (mais fait à la main) |
| Savons-nous détecter une vulnérabilité ? | Front oui (`npm audit`), back non (pas d'outil) | npm audit : 7 vulnérabilités trouvées | ⚠️ |
| Savons-nous qualifier si elle nous concerne ? | Oui | `npm audit --omit dev` : 1 seule en prod (zod) sur 7 ; `npm ls zod` montre le chemin | ✅ |
| Avons-nous un filet de tests ? | Back : 2 tests API seulement. Front : aucun test | FilmControllerApiTest | ❌ |
| Pouvons-nous déployer puis vérifier rapidement ? | Non : tout est manuel (ng serve, vérification en cliquant) | | ❌ |

## Le patch appliqué (npm audit fix)

| | Avant | Après |
|---|---|---|
| zod | 4.6.5 ❌ | 4.6.7 ✅ |
| Vulnérabilités en prod | 1 (high) | 0 ✅ |
| Vulnérabilités au total | 7 | 2 (vite, outils de dev uniquement) |

## Constats
- Le patch automatique a désaligné les versions d'Angular (@angular/cli 22.3.0, @angular/forms 22.2.1) :
  sans tests front, impossible de savoir si ça casse quelque chose → vérification manuelle obligatoire
- npm a bloqué 4 scripts d'installation non approuvés (esbuild, lmdb…) : protection anti-supply chain
- Restant : vite (via @angular/build), ne concerne que la machine de développement