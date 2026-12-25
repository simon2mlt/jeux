# Silmotiles : ajouter un morceau

1. `ly.txt` et `ly2.txt` listent les partitions du projet Mutopia (domaine public), compilées en MIDI avec LilyPond (`-dno-print-pages`).
2. `bati.py` découpe chaque morceau en trois parties, sépare mélodie et accompagnement, trouve les accords des cordes et écrit `partitions.js`. Une ligne par morceau dans `P`.
3. `main.py` contient les arrangements écrits à la main (Ode à la joie, Vive le vent, Korobeïniki, Carol of the Bells).
4. `ech.py` prépare les sons du piano et de l'orchestre.
5. Ajouter ensuite le titre, la vitesse, la difficulté et la pochette dans `../morceaux.js`, puis changer le numéro de cache dans `../sw.js`.

Les tuiles sont générées par `../charte.js`, l'affichage WebGL est dans `../rendu.js`.
