import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getVehiclePosition } from './entur.js';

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

const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function drawMap(element, trip, status, language = 'fr') {
  const words = {
    fr: { boarding: 'Montée', arrival: 'Arrivée', stop: 'Arrêt', live: 'Position transmise', estimated: 'Position estimée', noPosition: 'Position du bus indisponible pour ce trajet.', loading: 'Recherche de la position du bus…', updated: 'Mise à jour', delay: 'Retard', mapRoute: 'Parcours du transport', walkRoute: 'Marche', route: 'Trajet' },
    en: { boarding: 'Boarding', arrival: 'Arrival', stop: 'Stop', live: 'Reported position', estimated: 'Estimated position', noPosition: 'Bus position unavailable for this trip.', loading: 'Looking for the bus position…', updated: 'Updated', delay: 'Delay', mapRoute: 'Transit route', walkRoute: 'Walk', route: 'Route' },
    no: { boarding: 'Påstigning', arrival: 'Ankomst', stop: 'Holdeplass', live: 'Rapportert posisjon', estimated: 'Estimert posisjon', noPosition: 'Bussposisjon er ikke tilgjengelig for denne reisen.', loading: 'Søker etter bussens posisjon…', updated: 'Oppdatert', delay: 'Forsinkelse', mapRoute: 'Kollektivrute', walkRoute: 'Gange', route: 'Reise' },
  }[language] ?? words.fr;
  const map = L.map(element, { scrollWheelZoom: false });
  const tiles = L.tileLayer(import.meta.env.VITE_MAP_TILES || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  tiles.once('tileerror', () => {
    if (status.dataset.kind === 'vehicle') return;
    status.dataset.kind = 'tile';
    status.textContent = language === 'en' ? 'The map background may be partly unavailable.' : language === 'no' ? 'Kartbakgrunnen kan være delvis utilgjengelig.' : 'Le fond de carte peut être partiellement indisponible.';
  });
  let lastTileError = 0;
  tiles.on('tileerror', () => { lastTileError = Date.now(); });
  tiles.on('load', () => {
    if (Date.now() - lastTileError > 2500 && status.dataset.kind === 'tile') status.textContent = '';
  });
  const bounds = L.latLngBounds();
  const rideLegs = trip.legs.filter((leg) => leg.ride);
  const stopMarkers = new Set();
  const addStop = (place, label) => {
    if (!Number.isFinite(place?.latitude) || !Number.isFinite(place?.longitude)) return;
    const key = `${place.latitude.toFixed(5)},${place.longitude.toFixed(5)}`;
    if (stopMarkers.has(key)) return;
    stopMarkers.add(key);
    const marker = L.circleMarker([place.latitude, place.longitude], {
      radius: 5, color: '#fffdf3', weight: 2, fillColor: '#276b53', fillOpacity: 1,
    }).addTo(map);
    marker.bindTooltip(escapeHtml(place.name || words.stop), { direction: 'top', offset: [0, -5] });
    marker.bindPopup(`<strong>${escapeHtml(place.name || words.stop)}</strong><br>${escapeHtml(label)}`);
    bounds.extend([place.latitude, place.longitude]);
  };
  trip.legs.forEach((leg) => {
    const coordinates = (place) => [place.latitude, place.longitude];
    const start = coordinates(leg.fromPlace);
    const end = coordinates(leg.toPlace);
    const path = leg.pointsOnLink?.points ? decodePath(leg.pointsOnLink.points) : [];
    if (path.length > 1) {
      const line = L.polyline(path, leg.ride
        ? { color: '#276b53', weight: 5, opacity: 0.9 }
        : { color: '#866400', weight: 4, dashArray: '5 8', opacity: 0.8 }).addTo(map);
      bounds.extend(line.getBounds());
    }
    if (Number.isFinite(start[0]) && Number.isFinite(start[1])) bounds.extend(start);
    if (Number.isFinite(end[0]) && Number.isFinite(end[1])) bounds.extend(end);
    if (leg.ride) {
      addStop(leg.fromPlace, words.boarding);
      (leg.intermediateQuays ?? []).forEach((quay) => addStop(quay, words.stop));
      addStop(leg.toPlace, words.arrival);
    }
  });
  const firstStop = rideLegs[0]?.fromPlace ?? trip.legs.at(-1)?.toPlace;
  if (firstStop?.latitude && firstStop?.longitude) {
    L.circleMarker([firstStop.latitude, firstStop.longitude], { radius: 8, color: '#17251f', weight: 2, fillColor: '#edc861', fillOpacity: 1 })
      .addTo(map).bindTooltip(rideLegs.length ? words.boarding : words.arrival);
  }
  if (!bounds.isValid()) bounds.extend([63.43052, 10.39504]);
  map.fitBounds(bounds, { maxZoom: 16, padding: [22, 22] });

  const controller = new AbortController();
  if (rideLegs.length) {
    status.dataset.kind = 'vehicle';
    status.textContent = words.loading;
    Promise.all(rideLegs.map((leg) => getVehiclePosition(leg, controller.signal).catch(() => [])))
      .then((results) => {
        if (controller.signal.aborted || !element.isConnected) return;
        const vehicles = results.flat().filter((vehicle) =>
          Number.isFinite(vehicle.location?.latitude) && Number.isFinite(vehicle.location?.longitude));
        if (!vehicles.length) {
          status.textContent = words.noPosition;
          status.dataset.kind = 'vehicle';
          return;
        }
        vehicles.forEach((vehicle) => {
          const line = vehicle.line?.publicCode || vehicle.line?.name || '';
          const location = [vehicle.location.latitude, vehicle.location.longitude];
          const freshness = vehicle.lastUpdated ? new Date(vehicle.lastUpdated).toLocaleTimeString(
            { fr: 'fr-FR', en: 'en-GB', no: 'nb-NO' }[language] ?? 'fr-FR',
            { timeZone: 'Europe/Oslo', hour: '2-digit', minute: '2-digit' },
          ) : '';
          const positionLabel = vehicle.monitored === false ? words.estimated : words.live;
          const icon = L.divIcon({
            className: 'bus-map-marker',
            html: `<span class="bus-map-pin"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16V6.5C5 4.5 7 3 12 3s7 1.5 7 3.5V16M5 10h14M7 16v2m10-2v2M8 20h.01M16 20h.01M5 16h14"/></svg>${line ? `<b>${escapeHtml(line)}</b>` : ''}</span>`,
            iconSize: [42, 42], iconAnchor: [21, 21],
          });
          const marker = L.marker(location, { icon, zIndexOffset: 500 }).addTo(map);
          const details = [
            `<strong>${escapeHtml(line ? `${words.route} ${line}` : words.route)}</strong>`,
            vehicle.direction ? escapeHtml(vehicle.direction) : '',
            `<span>${escapeHtml(positionLabel)}</span>`,
            freshness ? `<small>${escapeHtml(words.updated)} ${escapeHtml(freshness)}</small>` : '',
          ].filter(Boolean).join('<br>');
          marker.bindPopup(details);
          bounds.extend(location);
        });
        map.fitBounds(bounds, { maxZoom: 16, padding: [22, 22] });
        status.textContent = '';
        status.dataset.kind = '';
      });
  } else if (status.dataset.kind !== 'tile') status.textContent = '';
  return () => { controller.abort(); map.remove(); };
}
