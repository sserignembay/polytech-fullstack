# Inventaire des dépendances (Cyclone DX)

## Estimation à la louche (avant de vérifier)
- Back (Spring) : ~20 dépendances
- Front (Angular) : ~50 dépendances

## Réalité – Back (CycloneDX, plugin org.cyclonedx.bom 3.4.0)
- Total : 114 composants (estimation : 20)
- Directes : 5 (webmvc, data-jpa, postgresql + 2 de test)
- Transitives : 109
- Constat : 5 lignes dans build.gradle → 114 bibliothèques embarquées