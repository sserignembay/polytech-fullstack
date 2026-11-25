| Volume (10 000 films) | (curl) | 1 070 Ko | 29 | 7,8 Mo | 8,37 s | 11,39 s | 3,15 s |
| Volume (10 000 films) | ~230 ms | 1 068 Ko | 29 | 7,8 Mo | 8,37 s | 11,39 s | 3,15 s |

- Volume : le back passe de 16 ms à ~230 ms (x14), mais la page passe de 1,1 s à 8,4 s : le goulot principal est côté front (affichage de 10 000 lignes).
- Un appel isolé à 2,98 s (probablement le garbage collector Java).
- Pendant le chargement, la page affiche "aucun film enregistré" (mauvaise expérience utilisateur).