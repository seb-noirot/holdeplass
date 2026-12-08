import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function decodePath(encoded) {
  const coordinates = [];
  let current = 0;
  let latitude = 0;
  let longitude = 0;
  function delta() {
    let result = 0;
    let shift = 0;
    let part;
    do {
      if (current >= encoded.length || shift > 30) throw new Error('Invalid polyline');
      part = encoded.charCodeAt(current++) - 63;
      result |= (part & 31) << shift;
      shift += 5;
    } while (part >= 32);
    return result & 1 ? ~(result >> 1) : result >> 1;
  }
  while (current < encoded.length) {
    latitude += delta();
    longitude += delta();
    coordinates.push([latitude / 1e5, longitude / 1e5]);
  }
  return coordinates;
}

export function drawMap(element, trip, status) {
  const map = L.map(element, { scrollWheelZoom: false });
  const tiles = L.tileLayer(import.meta.env.VITE_MAP_TILES || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  tiles.once('tileerror', () => { status.textContent = 'Le fond de carte peut être partiellement indisponible.'; });
  let lastTileError = 0;
  tiles.on('tileerror', () => { lastTileError = Date.now(); });
  tiles.on('load', () => {
    if (Date.now() - lastTileError > 2500) status.textContent = '';
  });
  const bounds = L.latLngBounds();
  const firstRideIndex = trip.legs.findIndex((leg) => leg.ride);
  const visibleLegs = trip.legs.slice(0, firstRideIndex < 0 ? undefined : firstRideIndex + 1);
  visibleLegs.forEach((leg) => {
    const coordinates = (place) => [place.latitude, place.longitude];
    const start = coordinates(leg.fromPlace);
    const end = coordinates(leg.toPlace);
    const path = leg.pointsOnLink?.points ? decodePath(leg.pointsOnLink.points) : [];
    if (path.length > 1) {
      const line = L.polyline(path, { color: leg.ride ? '#174637' : '#866400', weight: 5, dashArray: leg.ride ? undefined : '5 8' }).addTo(map);
      bounds.extend(line.getBounds());
    }
    bounds.extend(start);
    bounds.extend(end);
    if (leg.ride) {
      const label = document.createElement('span');
      const stop = leg.fromPlace.quay?.stopPlace?.name ?? leg.fromPlace.name;
      label.textContent = [stop, leg.fromPlace.quay?.publicCode].filter(Boolean).join(' · ');
      L.circleMarker(start, { radius: 6, color: '#174637', fillColor: '#edc861', fillOpacity: 1 }).addTo(map).bindTooltip(label);
    }
  });
  const firstStop = firstRideIndex >= 0 ? trip.legs[firstRideIndex].fromPlace : trip.legs.at(-1).toPlace;
  L.circleMarker([firstStop.latitude, firstStop.longitude], { radius: 8, color: '#17251f', fillColor: '#edc861', fillOpacity: 1 })
    .addTo(map).bindTooltip(firstRideIndex >= 0 ? 'Premier arrêt · embarquement' : 'Destination');
  map.fitBounds(bounds, { maxZoom: 17, padding: [20, 20] });
  return () => map.remove();
}
