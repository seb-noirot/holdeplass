import './style.css';
import { CENTRE, SUGGESTIONS, findTrips, searchPlaces } from './entur.js';
import { icon } from './icons.js';

const translations = {
  fr: { journey:'Itinéraire', where:'On va où ?', origin:'Départ', destination:'Destination', chooseOrigin:'Choisir un départ', favorites:'Favoris', edit:'Modifier', add:'Ajouter', upcoming:'Prochains trajets', refresh:'Actualiser les trajets', data:'Données', timeZone:'Heure de Trondheim', install:'Installer l’application', allowPosition:'Utiliser ma position', start:'Point de départ', addFavorite:'Ajouter un favori', chooseDestinationTitle:'Destination', search:'Adresse ou arrêt', searchBusy:'Recherche…', noPlace:'Aucun lieu trouvé.', searchFailed:'Recherche indisponible. Réessaie dans un instant.', save:'Enregistrer', editFavorite:'Modifier le favori', saveFavorite:'Enregistrer le favori', favoriteName:'Nom du favori', home:'Maison', work:'Boulot', delete:'Supprimer', favoritesTitle:'Mes favoris', chooseRoute:'Choisis un départ et une destination différents.', searchingTrips:'Recherche des prochains trajets…', noTransit:'Aucun transport proposé. Itinéraire à pied disponible.', noTrips:'Aucun trajet trouvé dans les 90 prochaines minutes.', offline:'Tu es hors ligne. Une connexion est nécessaire pour afficher les horaires.', unavailable:'Entur est momentanément indisponible. Réessaie.', past:'Départ prévu passé', now:'Partir maintenant', departArrive:'Départ · Arrivée', realtime:'Temps réel', scheduled:'Planifié', walking:'À pied', atStop:'À l’arrêt', mapTitle:'Carte du trajet', mapUnavailable:'Carte indisponible.', mapWarning:'Le fond de carte peut être partiellement indisponible.', mapButton:'Voir sur la carte', navigateStop:'Aller à l’arrêt', navigateDestination:'Continuer vers la destination', navigationTitle:'Ouvrir dans Google Maps', walkToFirstStop:'À pied jusqu’au premier arrêt', locationSearching:'Recherche de ta position…', locationDenied:'Position non autorisée. Choisis un départ.', locationMissing:'Position introuvable. Choisis un départ.', positionUnavailable:'Position indisponible. Choisis un départ.', mapTakenRoute:'Trajet choisi', mapLineRoute:'Ligne complète', mapWalkRoute:'Marche', mapStop:'Arrêts', mapLoading:'Recherche du bus…', mapNoPosition:'Position du bus indisponible pour ce trajet.', saveFailed:'Enregistrement impossible sur cet appareil.', nameRequired:'Indique un nom pour ce favori.', lang:'Langue', searchDestination:'Adresse ou arrêt', routeUpdated:'Mis à jour à {time}', walkingDuration:'{minutes} min de marche', bus:'Bus', coach:'Car', tram:'Tram', train:'Train', metro:'Métro', water:'Bateau', transport:'Transport', stop:'Monter à', alight:'Descendre à', direction:'direction', walk:'min à pied', leave:'Partir dans {minutes} min', hintName:'Maison, Boulot…' },
  en: { journey:'Journey', where:'Where to?', origin:'From', destination:'To', chooseOrigin:'Choose a starting point', favorites:'Favorites', edit:'Edit', add:'Add', upcoming:'Next departures', refresh:'Refresh departures', data:'Data', timeZone:'Trondheim local time', install:'Install app', allowPosition:'Use my location', start:'Starting point', addFavorite:'Add a favorite', chooseDestinationTitle:'Destination', search:'Address or stop', searchBusy:'Searching…', noPlace:'No places found.', searchFailed:'Search is unavailable. Try again shortly.', save:'Save', editFavorite:'Edit favorite', saveFavorite:'Save favorite', favoriteName:'Favorite name', home:'Home', work:'Work', delete:'Delete', favoritesTitle:'My favorites', chooseRoute:'Choose different start and destination points.', searchingTrips:'Finding upcoming departures…', noTransit:'No transit option found. A walking route is available.', noTrips:'No routes found in the next 90 minutes.', offline:'You’re offline. Connect to see departure times.', unavailable:'Entur is temporarily unavailable. Try refreshing.', past:'Scheduled departure has passed', now:'Leave now', departArrive:'Depart · Arrive', realtime:'Real time', scheduled:'Scheduled', walking:'Walk', atStop:'At the stop', mapTitle:'Route map', mapUnavailable:'Map unavailable.', mapWarning:'The map background may be partially unavailable.', mapButton:'Show map', navigateStop:'Navigate to stop', navigateDestination:'Continue to destination', navigationTitle:'Open in Google Maps', walkToFirstStop:'Walk to first boarding stop', locationSearching:'Finding your location…', locationDenied:'Location access denied. Choose a starting point.', locationMissing:'Could not find your location. Choose a starting point.', positionUnavailable:'Location unavailable. Choose a starting point.', mapTakenRoute:'Chosen journey', mapLineRoute:'Full line', mapWalkRoute:'Walk', mapStop:'Stops', mapLoading:'Looking for the bus…', mapNoPosition:'Bus position unavailable for this trip.', saveFailed:'Could not save on this device.', nameRequired:'Enter a name for this favorite.', lang:'Language', searchDestination:'Address or stop', routeUpdated:'Updated at {time}', walkingDuration:'{minutes} min walk', bus:'Bus', coach:'Coach', tram:'Tram', train:'Train', metro:'Metro', water:'Ferry', transport:'Transit', stop:'Board at', alight:'Get off at', direction:'towards', walk:'min walk', leave:'Leave in {minutes} min', hintName:'Home, Work…' },
  no: { journey:'Reise', where:'Hvor skal du?', origin:'Fra', destination:'Til', chooseOrigin:'Velg startsted', favorites:'Favoritter', edit:'Rediger', add:'Legg til', upcoming:'Neste avganger', refresh:'Oppdater avganger', data:'Data', timeZone:'Lokal tid i Trondheim', install:'Installer appen', allowPosition:'Bruk min posisjon', start:'Startsted', addFavorite:'Legg til favoritt', chooseDestinationTitle:'Destinasjon', search:'Adresse eller holdeplass', searchBusy:'Søker…', noPlace:'Ingen steder funnet.', searchFailed:'Søket er utilgjengelig. Prøv igjen.', save:'Lagre', editFavorite:'Rediger favoritt', saveFavorite:'Lagre favoritt', favoriteName:'Navn på favoritt', home:'Hjem', work:'Jobb', delete:'Slett', favoritesTitle:'Mine favoritter', chooseRoute:'Velg forskjellige start- og destinasjonssteder.', searchingTrips:'Søker etter avganger…', noTransit:'Ingen kollektivrute funnet. En gå-rute er tilgjengelig.', noTrips:'Ingen reiser funnet de neste 90 minuttene.', offline:'Du er frakoblet. Koble til internett for å se avgangstider.', unavailable:'Entur er midlertidig utilgjengelig. Prøv å oppdatere.', past:'Planlagt avgang har passert', now:'Gå nå', departArrive:'Avgang · Ankomst', realtime:'Sanntid', scheduled:'Rutetid', walking:'Til fots', atStop:'Ved holdeplassen', mapTitle:'Reisekart', mapUnavailable:'Kart utilgjengelig.', mapWarning:'Kartbakgrunnen kan være delvis utilgjengelig.', mapButton:'Vis kart', navigateStop:'Naviger til holdeplassen', navigateDestination:'Fortsett til destinasjonen', navigationTitle:'Åpne i Google Maps', walkToFirstStop:'Gå til første holdeplass', locationSearching:'Finner posisjonen din…', locationDenied:'Posisjon er ikke tillatt. Velg startsted.', locationMissing:'Fant ikke posisjonen din. Velg startsted.', positionUnavailable:'Posisjon er utilgjengelig. Velg startsted.', mapTakenRoute:'Valgt reise', mapLineRoute:'Hele linjen', mapWalkRoute:'Gange', mapStop:'Holdeplasser', mapLoading:'Søker etter bussen…', mapNoPosition:'Bussposisjon er ikke tilgjengelig for denne reisen.', saveFailed:'Kunne ikke lagre på denne enheten.', nameRequired:'Skriv inn et navn på favoritten.', lang:'Språk', searchDestination:'Adresse eller holdeplass', routeUpdated:'Oppdatert kl. {time}', walkingDuration:'{minutes} min gange', bus:'Buss', coach:'Ekspressbuss', tram:'Trikk', train:'Tog', metro:'T-bane', water:'Båt', transport:'Transport', stop:'Gå på ved', alight:'Gå av ved', direction:'mot', walk:'min gange', leave:'Gå om {minutes} min', hintName:'Hjem, Jobb…' },
};
const languageKey = 'holdeplass.language.v1';
let language = (() => { try { const value = localStorage.getItem(languageKey); return value in translations ? value : 'fr'; } catch { return 'fr'; } })();
const t = (key, values = {}) => Object.entries(values).reduce((text, [name, value]) => text.replace(`{${name}}`, String(value)), translations[language][key] ?? translations.fr[key] ?? key);

const $ = (id) => document.getElementById(id);
const escape = (text = '') => String(text).replace(/[&<>"']/g, (char) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
let clock;
let day;
function setFormatters(){const locale={fr:'fr-FR',en:'en-GB',no:'nb-NO'}[language];clock=new Intl.DateTimeFormat(locale,{timeZone:'Europe/Oslo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});day=new Intl.DateTimeFormat(locale,{timeZone:'Europe/Oslo',day:'numeric',month:'short'});}
setFormatters();
const time = (value) => clock.format(new Date(value));
const minutes = (seconds) => Math.ceil(seconds / 60);
const eta = (value) => Math.max(0, Math.ceil((Date.parse(value) - Date.now()) / 60000));
const positionKey = (place) => place && (place.stopId ?? `${place.lat.toFixed(5)},${place.lon.toFixed(5)}`);
const samePlace = (a, b) => a && b && positionKey(a) === positionKey(b);
const boardName = (place) => {
  const name = place.quay?.stopPlace?.name || place.name;
  const code = place.quay?.publicCode;
  return code && code !== name ? `${name} · ${language==='no'?'plattform':language==='en'?'platform':'quai'} ${code}` : name;
};

const storageKey = 'holdeplass.favorites.v1';
function readFavorites() {
  try {
    const items = JSON.parse(localStorage.getItem(storageKey)) ?? [];
    return items.filter(({ id, label, place }) =>
      typeof id === 'string' && typeof label === 'string' &&
      typeof place?.name === 'string' && Number.isFinite(place.lat) && Number.isFinite(place.lon));
  } catch {
    return [];
  }
}

let favorites = readFavorites();
let origin = CENTRE;
let destination = favorites[0]?.place ?? SUGGESTIONS[0];
let tripRequest;
let activeTrips = [];
let renderedTrips = [];
let updatedAt = null;
let geoAttempt = 0;
let openTrips = new Set();
let installPrompt;

for (const [id, name] of Object.entries({
  gps: 'gps', 'save-destination': 'star', refresh: 'refresh', 'close-sheet': 'close', install: 'install',
})) $(id).innerHTML = icon(name);

$('gps').insertAdjacentHTML('beforeend', `<span>${t('allowPosition')}</span>`);

function favoriteIcon(label) {
  if (/^(maison|chez moi|hjem)$/i.test(label)) return 'home';
  if (/^(boulot|travail|bureau|jobb)$/i.test(label)) return 'work';
  return 'star';
}

function renderPlaces() {
  const field = (symbol, label, value, placeholder) =>
    `${icon(symbol, 21)}<span><small>${label}</small><strong>${escape(value || placeholder)}</strong></span>`;
  const favorite = favorites.find((item) => samePlace(item.place, destination));
  $('pick-origin').innerHTML = field(origin?.gps ? 'gps' : 'origin', t('origin'), origin?.name, t('chooseOrigin'));
  $('pick-destination').innerHTML = field('pin', t('destination'), favorite?.label ?? destination?.name, t('search'));
  $('save-destination').hidden = !destination;
  $('save-destination').classList.toggle('saved', Boolean(favorite));
  const saveLabel = favorite ? 'Modifier ce favori' : 'Enregistrer ce favori';
  $('save-destination').title = t(favorite ? 'editFavorite' : 'saveFavorite');
  $('save-destination').setAttribute('aria-label', t(favorite ? 'editFavorite' : 'saveFavorite'));
  $('manage-favorites').hidden = !favorites.length;
  $('manage-favorites').textContent = t('edit');
  $('favorites').innerHTML = favorites.map(({ id, label, place }) =>
    `<button class="chip" data-favorite="${escape(id)}" aria-pressed="${Boolean(samePlace(place, destination))}">
      ${icon(favoriteIcon(label), 17)}${escape(label)}
    </button>`,
  ).join('') + `<button class="chip add" id="add-favorite">${icon('plus', 17)} ${t('add')}</button>`;
}

function setOrigin(place) {
  geoAttempt++;
  $('gps').disabled = false;
  $('gps-message').hidden = true;
  origin = place;
  renderPlaces();
  loadTrips();
}

function setDestination(place) {
  destination = place;
  renderPlaces();
  loadTrips();
}

function locate() {
  const attempt = ++geoAttempt;
  const message = $('gps-message');
  const fail = (text) => {
    if (attempt !== geoAttempt) return;
    $('gps').disabled = false;
    message.hidden = false;
    message.textContent = text;
  };
  if (!navigator.geolocation) {
    fail('Position indisponible. Choisis une adresse ou un arrêt de départ.');
    return;
  }
  $('gps').disabled = true;
  message.hidden = false;
  message.textContent = 'Recherche de ta position…';
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    if (attempt === geoAttempt) setOrigin({ name: 'Ma position', lat: coords.latitude, lon: coords.longitude, gps: true });
  }, (error) => {
    fail(error.code === 1 ? 'Position non autorisée. Tu peux choisir ton départ.' : 'Position introuvable. Tu peux choisir ton départ.');
  }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 });
}

const sheet = $('sheet');
let sheetCleanup = () => {};
function showSheet(title, body) {
  sheetCleanup();
  sheetCleanup = () => {};
  $('sheet-title').textContent = title;
  $('sheet-content').innerHTML = body;
  if (!sheet.open) sheet.showModal();
}
sheet.addEventListener('close', () => {
  sheetCleanup();
  sheetCleanup = () => {};
});
$('close-sheet').onclick = () => sheet.close();

function choosePlace(kind) {
  const isOrigin = kind === 'origin';
  const isFavorite = kind === 'favorite';
  showSheet(isOrigin ? t('start') : isFavorite ? t('addFavorite') : t('chooseDestinationTitle'), `
    <label class="search-field" for="place-search">${icon('search')}
      <input id="place-search" type="search" aria-label="${escape(t('search'))}" placeholder="${escape(t('search'))}" autocomplete="off" maxlength="120">
    </label>
    <p class="sheet-message" id="search-status" role="status"></p>
    <div class="place-list" id="place-list"></div>`);
  const input = $('place-search');
  const list = $('place-list');
  const status = $('search-status');
  let searchRequest;
  let debounce;
  let places = [];
  function showPlaces(items, shortcuts = false) {
    places = items;
    list.innerHTML = (isOrigin && shortcuts ? `<button type="button" id="sheet-gps">
      ${icon('gps')}<span><strong>Utiliser ma position</strong></span>${icon('arrow', 17)}</button>` : '') +
      items.map((place, index) =>
        `<button type="button" data-place="${index}">${icon('pin')}
         <span><strong>${escape(place.name)}</strong><small>${escape(place.detail)}</small></span>
         ${icon('arrow', 17)}</button>`).join('');
  }
  const shortcuts = isOrigin ? [CENTRE, ...favorites.map((item) => item.place)] : SUGGESTIONS;
  showPlaces(shortcuts, true);
  list.onclick = (event) => {
    if (event.target.closest('#sheet-gps')) {
      sheet.close();
      locate();
      return;
    }
    const button = event.target.closest('[data-place]');
    if (!button) return;
    const place = places[Number(button.dataset.place)];
    if (isFavorite) {
      editFavorite(place);
      return;
    }
    sheet.close();
    if (isOrigin) setOrigin(place);
    else setDestination(place);
  };
  input.oninput = () => {
    searchRequest?.abort();
    clearTimeout(debounce);
    const query = input.value.trim();
    status.textContent = '';
    if (query.length < 2) {
      showPlaces(shortcuts, true);
      return;
    }
    showPlaces([]);
    status.textContent = t('searchBusy');
    debounce = setTimeout(async () => {
      const request = new AbortController();
      searchRequest = request;
      try {
        const results = await searchPlaces(query, request.signal);
        if (request.signal.aborted) return;
        status.textContent = results.length ? '' : t('noPlace');
        showPlaces(results);
      } catch {
        if (!request.signal.aborted) status.textContent = t('searchFailed');
      }
    }, 300);
  };
  sheetCleanup = () => {
    clearTimeout(debounce);
    searchRequest?.abort();
  };
  input.focus();
}

function persistFavorites(next, errorNode) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    errorNode.textContent = 'Enregistrement impossible sur cet appareil.';
    return false;
  }
  favorites = next;
  renderPlaces();
  return true;
}

function editFavorite(place, existing = favorites.find((item) => samePlace(item.place, place))) {
  showSheet(existing ? t('editFavorite') : t('saveFavorite'), `
    <p class="favorite-address">${icon('pin', 18)} ${escape(place.detail ?? place.name)}</p>
    <form id="favorite-form">
      <label for="favorite-name">${escape(t('favoriteName'))}</label>
      <input id="favorite-name" name="name" placeholder="${escape(t('hintName'))}" maxlength="38" required value="${escape(existing?.label ?? '')}">
      <div class="name-shortcuts">
        <button type="button" class="chip" data-label="Maison">${icon('home', 17)} Maison</button>
        <button type="button" class="chip" data-label="Boulot">${icon('work', 17)} Boulot</button>
      </div>
      <p class="sheet-message" id="favorite-error" role="status"></p>
      <div class="form-actions">
        <button class="primary" type="submit">Enregistrer</button>
        ${existing ? `<button type="button" class="text-button danger" id="delete-favorite">${icon('trash', 17)} Supprimer</button>` : ''}
      </div>
    </form>`);
  const input = $('favorite-name');
  const error = $('favorite-error');
  document.querySelectorAll('[data-label]').forEach((button) => {
    button.onclick = () => { input.value = button.dataset.label; input.focus(); };
  });
  $('favorite-form').onsubmit = (event) => {
    event.preventDefault();
    const label = input.value.trim();
    if (!label) {
      error.textContent = 'Indique un nom pour ce favori.';
      input.focus();
      return;
    }
    const item = { id: existing?.id ?? crypto.randomUUID(), place, label };
    const next = existing ? favorites.map((favorite) => favorite.id === item.id ? item : favorite) : [...favorites, item];
    if (!persistFavorites(next, error)) return;
    sheet.close();
    if (!samePlace(place, destination)) setDestination(place);
  };
  if (existing) {
    $('delete-favorite').onclick = () => {
      if (persistFavorites(favorites.filter((item) => item.id !== existing.id), error)) sheet.close();
    };
  }
  input.focus();
}

function manageFavorites() {
  showSheet('Mes favoris', `<div class="place-list">${favorites.map((favorite) =>
    `<button data-edit="${escape(favorite.id)}">${icon(favoriteIcon(favorite.label))}
     <span><strong>${escape(favorite.label)}</strong><small>${escape(favorite.place.detail ?? favorite.place.name)}</small></span>
     ${icon('arrow', 17)}</button>`).join('')}</div>`);
  $('sheet-content').querySelectorAll('[data-edit]').forEach((button) => {
    button.onclick = () => {
      const favorite = favorites.find((item) => item.id === button.dataset.edit);
      editFavorite(favorite.place, favorite);
    };
  });
}

const vehicle = (mode) => ({
  bus: ['bus', t('bus')], coach: ['bus', t('coach')], tram: ['train', t('tram')],
  rail: ['train', t('train')], metro: ['train', t('metro')], water: ['water', t('water')],
})[mode.toLowerCase()] ?? ['bus', t('transport')];
const walking = (leg) => minutes(leg.duration);
const rideStart = (trip) => trip.legs.find((leg) => leg.ride)?.expectedStartTime;
const tripKey = (trip) => trip.legs.filter((leg) => leg.ride)
  .map((leg) => `${leg.line?.publicCode}|${leg.fromPlace.quay?.id}|${leg.aimedStartTime}`).join(';') || 'walk';
const formatWalk = (value) => value ? `${value} ${t('walk')}` : t('atStop');

function tripSteps(trip) {
  return trip.legs.map((leg, index) => {
    const last = index === trip.legs.length - 1;
    if (!leg.ride) {
      return `<li><span class="step-icon">${icon('walk', 18)}</span><div>
        <strong>${formatWalk(walking(leg))} ${last ? `jusqu’à ${escape(destination.name)}` : `jusqu’à ${escape(boardName(leg.toPlace))}`}</strong>
        <small>${time(leg.expectedStartTime)}–${time(leg.expectedEndTime)}${leg.distance ? ` · ${Math.round(leg.distance)} m` : ''}</small>
      </div></li>`;
    }
    const [symbol, mode] = vehicle(leg.mode);
    const direction = leg.fromEstimatedCall?.destinationDisplay?.frontText;
    return `<li><span class="step-icon transit">${icon(symbol, 18)}</span><div>
      <strong>${mode} ${escape(leg.line?.publicCode ?? '')}${direction ? ` · direction ${escape(direction)}` : ''}</strong>
      <small>${time(leg.expectedStartTime)} · Monter à ${escape(boardName(leg.fromPlace))}</small>
      <small>${time(leg.expectedEndTime)} · Descendre à ${escape(boardName(leg.toPlace))}</small>
    </div></li>`;
  }).join('');
}

function tripCard(trip, index) {
  const rides = trip.legs.filter((leg) => leg.ride);
  const first = rides[0];
  const access = first ? minutes(trip.legs.slice(0, trip.legs.indexOf(first)).reduce((total, leg) => total + leg.duration, 0)) : 0;
  const key = tripKey(trip);
  const boardingStop = first && boardName(first.fromPlace);
  const boardingCoordinates = first && `${first.fromPlace.latitude},${first.fromPlace.longitude}`;
  const boardingNavigation = boardingCoordinates && `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(boardingCoordinates)}&travelmode=walking&dir_action=navigate`;
  const live = rides.some((leg) => leg.realtime);
  const transferCount = rides.length - 1;
  const tokens = rides.map((leg) => {
    const [symbol, mode] = vehicle(leg.mode);
    return `<span class="line" aria-label="${mode} ${escape(leg.line?.publicCode ?? '')}">
      ${icon(symbol, 17)}<b>${escape(leg.line?.publicCode ?? mode)}</b>
    </span>`;
  }).join(`<span class="connection">${icon('arrow', 13)}</span>`);
  const leave = eta(trip.expectedStartTime);
  const departure = first?.expectedStartTime ?? trip.expectedStartTime;
  const departureDay = day.format(new Date(departure));
  const arrivalDay = day.format(new Date(trip.expectedEndTime));
  const dayNote = [departureDay, arrivalDay].filter((value, index, days) =>
    value !== day.format(new Date()) && days.indexOf(value) === index).join('–');
  return `<details class="trip ${index === 0 ? 'first' : ''}" data-index="${index}" ${openTrips.has(key) ? 'open' : ''}>
    <summary>
      <div class="trip-main">
        <div class="services">${first ? tokens : `<span class="line on-foot">${icon('walk', 17)} À pied</span>`}</div>
        <div class="timing">
          <div class="times"><span>${time(departure)}</span>${icon('arrow', 16)}<span>${time(trip.expectedEndTime)}</span></div>
          <small>${first ? 'Départ · Arrivée' : `${minutes(trip.duration)} min de marche`}${dayNote ? ' · ' + escape(dayNote) : ''}</small>
        </div>
      </div>
      <p class="stop">${first ? `${icon('pin', 17)} <span>${escape(boardName(first.fromPlace))}</span><a class="stop-navigation" target="_blank" rel="noopener noreferrer" aria-label="${escape(t('walkToFirstStop'))} ${escape(boardingStop)} · ${escape(t('navigationTitle'))}" title="${escape(t('walkToFirstStop'))}" href="${boardingNavigation}">${icon('arrow', 18)}</a>` : `${icon('pin', 17)} <span>${escape(destination.name)}</span>`}</p>
      <div class="trip-meta">
        <span>${first ? `<b data-leave="${escape(trip.expectedStartTime)}">${leave ? `Partir dans ${leave} min` : t('now')}</b><span class="separator">·</span>${formatWalk(access)}` : 'Départ à ton rythme'}
          ${transferCount > 0 ? `<span class="separator">·</span>${transferCount} corr.` : ''}
        </span>
        <span class="trip-indicator">${first ? `<span class="time-type ${live ? 'live' : ''}">${live ? t('realtime') : t('scheduled')}</span>` : ''}${icon('down', 16)}</span>
      </div>
    </summary>
    <div class="trip-detail"><ol>${tripSteps(trip)}</ol>
      <button class="chip map-button" data-map="${index}">${icon('map', 18)} ${escape(t('mapButton'))}</button>
    </div>
  </details>`;
}

async function showMap(trip) {
  showSheet(t('mapTitle'), `<div id="map" aria-label="${escape(t('mapTitle'))}"></div><p class="map-legend"><span><i class="legend-taken"></i>${escape(t('mapTakenRoute'))}</span><span><i class="legend-line"></i>${escape(t('mapLineRoute'))}</span><span><i class="legend-walk"></i>${escape(t('mapWalkRoute'))}</span><span><i class="legend-stop"></i>${escape(t('mapStop'))}</span></p><p class="sheet-message" id="map-status" role="status">${escape(t('mapLoading'))}</p>`);
  const element = $('map');
  try {
    const { drawMap } = await import('./map.js');
    if (!sheet.open || !element.isConnected) return;
    sheetCleanup = drawMap(element, trip, $('map-status'), language);
  } catch {
    if (sheet.open && element.isConnected) $('map-status').textContent = 'Carte indisponible.';
  }
}

function renderTrips(trips) {
  renderedTrips = trips;
  $('trips').innerHTML = trips.map(tripCard).join('');
  $('trips').querySelectorAll('details').forEach((node, index) => {
    node.querySelector('.stop-navigation')?.addEventListener('click', (event) => event.stopPropagation());
    node.ontoggle = () => {
      if (!node.isConnected) return;
      const key = tripKey(trips[index]);
      if (node.open) openTrips.add(key);
      else openTrips.delete(key);
    };
  });
}

async function loadTrips({ background = false } = {}) {
  if (background && tripRequest) return;
  tripRequest?.abort();
  if (!origin || !destination || samePlace(origin, destination)) {
    tripRequest = undefined;
    $('refresh').disabled = true;
    $('result-status').textContent = 'Choisis un départ et une destination différents.';
    renderTrips([]);
    return;
  }
  const request = new AbortController();
  tripRequest = request;
  $('refresh').disabled = true;
  if (!background) {
    activeTrips = [];
    openTrips.clear();
    renderTrips([]);
    $('result-status').textContent = 'Recherche des prochains trajets…';
  }
  try {
    const results = await findTrips(origin, destination, request.signal);
    if (request.signal.aborted) return;
    const transit = results.filter((trip) => rideStart(trip));
    const walk = results.find((trip) => !rideStart(trip));
    activeTrips = [...transit, ...(walk ? [walk] : [])];
    updatedAt = new Date();
    if (!background || !$('trips').contains(document.activeElement)) renderTrips(activeTrips);
    $('result-status').textContent = transit.length ? t('routeUpdated', { time: time(updatedAt) })
      : walk ? t('noTransit')
        : t('noTrips');
  } catch {
    if (request.signal.aborted) return;
    $('result-status').textContent = background && activeTrips.length
      ? `Actualisation indisponible · horaires reçus à ${time(updatedAt)}`
      : navigator.onLine ? t('unavailable')
        : t('offline');
  } finally {
    if (tripRequest === request) {
      tripRequest = undefined;
      $('refresh').disabled = false;
    }
  }
}

$('gps').onclick = locate;
$('pick-origin').onclick = () => choosePlace('origin');
$('pick-destination').onclick = () => choosePlace('destination');
$('save-destination').onclick = () => editFavorite(destination);
$('manage-favorites').onclick = manageFavorites;
$('refresh').onclick = () => loadTrips();
$('favorites').onclick = (event) => {
  if (event.target.closest('#add-favorite')) choosePlace('favorite');
  const chip = event.target.closest('[data-favorite]');
  if (chip) setDestination(favorites.find((item) => item.id === chip.dataset.favorite).place);
};
$('trips').onclick = (event) => {
  const button = event.target.closest('[data-map]');
  if (button) showMap(renderedTrips[Number(button.dataset.map)]);
};
window.addEventListener('online', () => loadTrips({ background: true }));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && (!updatedAt || Date.now() - updatedAt > 45000)) loadTrips({ background: true });
});
setInterval(() => {
  if (!document.hidden) loadTrips({ background: true });
}, 45000);
setInterval(() => {
  if (document.hidden) return;
  document.querySelectorAll('[data-leave]').forEach((item) => {
    const left = Date.parse(item.dataset.leave) - Date.now();
    item.textContent = left < -30000 ? 'Départ prévu passé' : left <= 0 ? t('now') : `Partir dans ${Math.ceil(left / 60000)} min`;
  });
}, 12000);

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  $('install').hidden = false;
});
$('install').onclick = async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = undefined;
  $('install').hidden = true;
};
function applyLanguage() {
  document.documentElement.lang = language === 'no' ? 'nb' : language;
  $('language').value = language;
  $('language-label').textContent = t('lang');
  document.querySelector('.lead h1').textContent = t('where');
  document.querySelector('.journey').setAttribute('aria-label', t('journey'));
  $('favorite-title').textContent = t('favorites');
  $('departure-title').textContent = t('upcoming');
  $('refresh').setAttribute('aria-label', t('refresh'));
  $('refresh').title = t('refresh');
  $('gps').setAttribute('aria-label', t('allowPosition'));
  $('gps').title = t('allowPosition');
  $('install').setAttribute('aria-label', t('install'));
  $('install').title = t('install');
  document.querySelector('footer span:first-child').innerHTML = `${t('data')} <a href="https://entur.no/">Entur</a>`;
  document.querySelector('footer span:last-child').textContent = t('timeZone');
  renderPlaces();
  if (activeTrips.length) renderTrips(activeTrips);
}
$('language').onchange = () => {
  language = $('language').value;
  try { localStorage.setItem(languageKey, language); } catch {}
  setFormatters();
  applyLanguage();
};
window.addEventListener('appinstalled', () => { $('install').hidden = true; });
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register('/sw.js').catch(console.error);
}

renderPlaces();
applyLanguage();
loadTrips();
if (navigator.permissions && navigator.geolocation) {
  navigator.permissions.query({ name: 'geolocation' }).then(({ state }) => {
    if (state === 'granted' && !geoAttempt) locate();
  }).catch(() => {});
}
