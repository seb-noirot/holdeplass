const CLIENT = 'seb-noirot-holdeplass';
const API = 'https://api.entur.io';

export const CENTRE = { name: 'Trondheim Torg', detail: 'Midtbyen, Trondheim', lat: 63.43052, lon: 10.39504 };
export const SUGGESTIONS = [
  { name: 'Gløshaugen', detail: 'NTNU, Trondheim', lat: 63.41538, lon: 10.40273 },
  { name: 'Trondheim S', detail: 'Sentralstasjonen, Trondheim', lat: 63.43693, lon: 10.39947 },
  { name: 'St. Olavs hospital', detail: 'Øya, Trondheim', lat: 63.41984, lon: 10.38549 },
];

const TRIP_QUERY = `
  query Holdeplass($from: Location!, $to: Location!) {
    trip(from: $from, to: $to, numTripPatterns: 7, searchWindow: 90) {
      tripPatterns {
        expectedStartTime expectedEndTime duration
        legs {
          mode ride realtime duration distance aimedStartTime expectedStartTime expectedEndTime
          fromPlace { name latitude longitude quay { id publicCode stopPlace { name } } }
          toPlace { name latitude longitude quay { id publicCode stopPlace { name } } }
          line { publicCode }
          serviceJourney { id pointsOnLink { points } }
          serviceDate
          intermediateQuays { id name latitude longitude }
          serviceJourneyEstimatedCalls {
            stopPositionInPattern
            aimedArrivalTime aimedDepartureTime expectedArrivalTime expectedDepartureTime
            quay { id name latitude longitude }
          }
          fromEstimatedCall { realtime destinationDisplay { frontText } }
          pointsOnLink { points }
        }
      }
    }
  }
`;

async function request(path, options, signal) {
  const response = await fetch(API + path, {
    ...options,
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
    headers: { 'ET-Client-Name': CLIENT, ...options.headers },
  });
  if (!response.ok) throw new Error(`Entur HTTP ${response.status}`);
  return response.json();
}

export async function searchPlaces(text, signal) {
  const query = new URLSearchParams({
    text, size: '7', lang: 'no', 'focus.point.lat': CENTRE.lat, 'focus.point.lon': CENTRE.lon,
    'boundary.rect.min_lat': '62.65', 'boundary.rect.max_lat': '64.4',
    'boundary.rect.min_lon': '8.5', 'boundary.rect.max_lon': '12.7',
  });
  const { features } = await request(`/geocoder/v1/autocomplete?${query}`, {}, signal);
  return features.map(({ geometry, properties }) => ({
    name: properties.name,
    detail: properties.label,
    lat: geometry.coordinates[1],
    lon: geometry.coordinates[0],
    stopId: properties.id?.startsWith('NSR:StopPlace:') ? properties.id : undefined,
  }));
}

export async function findTrips(origin, destination, signal) {
  const location = (place) => ({
    ...(place.stopId ? { place: place.stopId } : {}),
    coordinates: { latitude: place.lat, longitude: place.lon },
  });
  const { data, errors } = await request('/journey-planner/v3/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: TRIP_QUERY,
      variables: { from: location(origin), to: location(destination) },
    }),
  }, signal);
  if (!data?.trip?.tripPatterns) throw new Error(errors?.[0]?.message ?? 'Entur : réponse incomplète');
  return data.trip.tripPatterns.sort((a, b) => {
    const departure = (trip) => (trip.legs.find((leg) => leg.ride)?.expectedStartTime ?? trip.expectedStartTime);
    return Date.parse(departure(a)) - Date.parse(departure(b)) || Date.parse(a.expectedEndTime) - Date.parse(b.expectedEndTime);
  });
}

const VEHICLE_QUERY = `
  query VehiclePositions($serviceJourneyId: String, $date: String, $codespaceId: String, $lineRef: String) {
    vehicles(serviceJourneyId: $serviceJourneyId, date: $date, codespaceId: $codespaceId, lineRef: $lineRef, maxDataAge: "PT5M") {
      direction serviceJourney { id date } line { publicCode name }
      location { latitude longitude }
      lastUpdated monitored delay bearing
    }
  }
`;

export async function getVehiclePosition(leg, signal) {
  if (!leg?.serviceJourney?.id) return [];
  const { data } = await request('/realtime/v2/vehicles/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: VEHICLE_QUERY,
      variables: {
        serviceJourneyId: leg.serviceJourney.id,
        date: leg.serviceDate ?? undefined,
        codespaceId: 'ATB',
        lineRef: undefined,
      },
    }),
  }, signal);
  return data?.vehicles ?? [];
}
