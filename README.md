# Holdeplass

Une PWA pour voir les prochains transports à Trondheim, depuis ta position vers tes lieux favoris.

- Choisis « Ma position » ou cherche une adresse ou un arrêt de départ.
- Sélectionne une destination, puis utilise l’étoile pour l’enregistrer comme Maison, Boulot ou sous un autre nom.
- Ouvre un trajet pour voir la marche, les arrêts, les quais, les correspondances et la carte.

La première visite propose Trondheim Torg → Gløshaugen, avec les horaires de la journée. Les favoris restent sur l’appareil. Les coordonnées de départ et d’arrivée sont envoyées directement à Entur pour calculer les trajets. Les heures sont affichées dans le fuseau `Europe/Oslo`. Un trajet est marqué « Temps réel » lorsque Entur signale des données temps réel pour au moins un segment de transport. L’application vérifie les horaires toutes les 45 secondes lorsque la page est visible.

## Lancer le projet

Node.js 22.12+ ou 24.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Utilise le build de production pour tester le service worker. La PWA garde son interface et ses favoris accessibles hors ligne. La recherche, les horaires et le fond de carte nécessitent une connexion. Sur Vercel, le preset Vite utilise `npm run build` et publie `dist`.

## Données

- [Entur Journey Planner](https://developer.entur.org/pages-journeyplanner-journeyplanner/) et [Geocoder](https://developer.entur.org/pages-geocoder-intro/), sous licence NLOD. Les requêtes identifient l’application via `ET-Client-Name`.
- [OpenStreetMap](https://www.openstreetmap.org/copyright) pour le fond de carte. L’application charge les tuiles à l’ouverture de la carte, avec la mise en cache HTTP du navigateur. La variable de build `VITE_MAP_TILES` permet de choisir un autre serveur de tuiles OSM avec la même attribution.
