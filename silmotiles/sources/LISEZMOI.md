# Silmotiles : ajouter un morceau

1. `ly.txt`, `ly2.txt` et `ly3.txt` listent les partitions du projet Mutopia, compilées en MIDI avec LilyPond (`-dno-print-pages`). `repar.sh` corrige les partitions trop anciennes pour la version actuelle.
2. `rap.py` contient les instrus originales (accords, mélodie, basse, batterie) et les versions trap ou drill.
3. `bati.py` découpe chaque morceau en trois parties, sépare mélodie et accompagnement, trouve les accords et écrit `partitions.js`. Une ligne par morceau dans `P`.
4. `ech.py` prépare les sons du piano et de l'orchestre.
5. Ajouter ensuite le titre, la vitesse et la pochette dans `../morceaux.js`, puis changer le numéro de cache dans `../sw.js`.

Les quatre niveaux (vitesse, nombre de tuiles par seconde, tuiles spéciales) sont réglés dans `../charte.js` : `CIBLE` et `vitesse`. L'affichage WebGL est dans `../rendu.js`.
