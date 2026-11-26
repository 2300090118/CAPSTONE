export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface NearbyFacility {
  id: string;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  address: string;
  phone: string | undefined;
  distanceKm: number;
}

export interface RouteResult {
  geometry: [number, number][];
  distanceKm: number;
  durationMinutes: number;
}

export interface RoadGraphResult {
  exploredEdges: Array<[number, number][]>;
  shortestPath: [number, number][];
  expandedNodeCount: number;
  nodeCount: number;
  edgeCount: number;
}

export interface DijkstraResult {
  visitedNodes: Coordinates[];
  path: Coordinates[];
}

function isValidCoordinates(latitude: number, longitude: number): boolean {
  return Number.isFinite(latitude) && Number.isFinite(longitude) && latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;
}

interface OverpassElement {
  id: number;
  type?: string;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string | undefined>;
}

interface RoadElement {
  type?: string;
  id?: number;
  geometry?: Array<{ lat?: number; lon?: number }>;
}

const OVERPASS_URLS = [
  'https://overpass.private.coffee/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];
const ASIA_OVERPASS_URL = 'https://ovp.dresel.systems/api-as/interpreter';
const SEARCH_RADIUS_METERS = 1500;
const MAX_DISPLAYED_FACILITIES = 3;
const REQUEST_TIMEOUT_MS = 7000;
const ROAD_GRAPH_TIMEOUT_MS = 7000;
const CACHE_TTL_MS = 5 * 60 * 1000;
const nearbyCache = new Map<string, { expiresAt: number; facilities: NearbyFacility[] }>();
const ROAD_GRAPH_URL = 'https://overpass-api.de/api/interpreter';

function facilityType(tags: Record<string, string | undefined>): string {
  if (tags.amenity === 'hospital' || tags.healthcare === 'hospital') return 'Hospital';
  if (tags.amenity === 'clinic' || tags.healthcare === 'clinic') return 'Clinic';
  if (tags.amenity === 'doctors' || tags.healthcare === 'doctor') return 'Doctor';
  if (tags.healthcare === 'physiotherapist') return 'Physiotherapist';
  if (tags.healthcare === 'dietitian') return 'Dietitian';
  if (tags.amenity === 'pharmacy') return 'Pharmacy';
  return 'Healthcare facility';
}

function distanceInKm(from: Coordinates, latitude: number, longitude: number): number {
  const earthRadius = 6371;
  const latDelta = ((latitude - from.latitude) * Math.PI) / 180;
  const lonDelta = ((longitude - from.longitude) * Math.PI) / 180;
  const a = Math.sin(latDelta / 2) ** 2 + Math.cos((from.latitude * Math.PI) / 180) * Math.cos((latitude * Math.PI) / 180) * Math.sin(lonDelta / 2) ** 2;
  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function normalizePhoneNumber(value?: string): string | null {
  if (!value?.trim()) return null;
  const firstNumber = value.trim().split(/\s*(?:;|\/|\bor\b)\s*/i)[0];
  const normalized = firstNumber.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');
  return normalized || null;
}

function specialtyClauses(specialty: string): string[] {
  const normalized = specialty.toLowerCase();
  const clauses = [
    '["amenity"="hospital"]',
    '["amenity"="clinic"]',
    '["amenity"="doctors"]',
    '["healthcare"="physiotherapist"]',
    '["healthcare"="dietitian"]',
    '["healthcare"="nutrition_counselling"]',
    '["healthcare"="doctor"]',
  ];
  if (normalized.includes('physio')) return [clauses[3], ...clauses.filter((clause) => clause !== clauses[3])];
  if (normalized.includes('nutrition') || normalized.includes('diet')) return [clauses[4], clauses[5], ...clauses.filter((clause) => clause !== clauses[4] && clause !== clauses[5])];
  return clauses;
}

function boundingBox(coordinates: Coordinates): { south: number; west: number; north: number; east: number } {
  const latitudeDelta = SEARCH_RADIUS_METERS / 111320;
  const longitudeDelta = SEARCH_RADIUS_METERS / (111320 * Math.cos((coordinates.latitude * Math.PI) / 180));
  return {
    south: coordinates.latitude - latitudeDelta,
    west: coordinates.longitude - longitudeDelta,
    north: coordinates.latitude + latitudeDelta,
    east: coordinates.longitude + longitudeDelta,
  };
}

function buildQuery(coordinates: Coordinates, specialty: string): string {
  const around = `around:${SEARCH_RADIUS_METERS},${coordinates.latitude},${coordinates.longitude}`;
  const specialtyTags = specialtyClauses(specialty)
    .filter((clause) => clause.includes('healthcare'))
    .map((clause) => clause.replace('["healthcare"="', '').replace('"]', ''));
  const healthcareFilter = specialtyTags.length ? `;node[healthcare~"^(${specialtyTags.join('|')})$"](${around})` : '';
  return `[out:json][timeout:6];\n(\n  node[amenity~"^(hospital|clinic|doctors)$"](${around})${healthcareFilter};\n);\nout tags center qt;`;
}

function getOverpassUrls(coordinates: Coordinates): string[] {
  const isAsia = coordinates.latitude >= -10 && coordinates.latitude <= 80
    && coordinates.longitude >= 25 && coordinates.longitude <= 180;
  return isAsia ? [ASIA_OVERPASS_URL, ...OVERPASS_URLS] : OVERPASS_URLS;
}

function buildRoadGraphQuery(coordinates: Coordinates): string {
  const box = boundingBox(coordinates);
  const bounds = `${box.south},${box.west},${box.north},${box.east}`;
  return `[out:json][timeout:8];way[highway](${bounds});out geom qt;`;
}

function coordinateKey(point: [number, number]): string {
  return `${point[0].toFixed(7)},${point[1].toFixed(7)}`;
}

interface RoadEdge {
  to: string;
  weightKm: number;
  geometry: [number, number][];
}

interface RoadNode {
  id: string;
  point: [number, number];
  edges: RoadEdge[];
}

interface QueueEntry {
  id: string;
  distance: number;
}

class MinHeap {
  private readonly values: QueueEntry[] = [];

  get size(): number { return this.values.length; }

  push(entry: QueueEntry): void {
    this.values.push(entry);
    let index = this.values.length - 1;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.values[parent].distance <= this.values[index].distance) break;
      [this.values[parent], this.values[index]] = [this.values[index], this.values[parent]];
      index = parent;
    }
  }

  pop(): QueueEntry | undefined {
    if (!this.values.length) return undefined;
    const first = this.values[0];
    const last = this.values.pop();
    if (last && this.values.length) {
      this.values[0] = last;
      let index = 0;
      while (true) {
        const left = index * 2 + 1;
        const right = left + 1;
        let smallest = index;
        if (left < this.values.length && this.values[left].distance < this.values[smallest].distance) smallest = left;
        if (right < this.values.length && this.values[right].distance < this.values[smallest].distance) smallest = right;
        if (smallest === index) break;
        [this.values[index], this.values[smallest]] = [this.values[smallest], this.values[index]];
        index = smallest;
      }
    }
    return first;
  }
}

function graphDistance(from: [number, number], to: [number, number]): number {
  return distanceInKm({ latitude: from[0], longitude: from[1] }, to[0], to[1]);
}

function nearestGraphNode(nodes: Map<string, RoadNode>, target: Coordinates): string | null {
  let nearestId: string | null = null;
  let nearestDistance = Number.POSITIVE_INFINITY;
  nodes.forEach((node) => {
    const distance = distanceInKm(target, node.point[0], node.point[1]);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestId = node.id;
    }
  });
  return nearestId;
}

function buildRoadGraph(elements: RoadElement[]): { nodes: Map<string, RoadNode>; edgeCount: number } {
  const nodes = new Map<string, RoadNode>();
  let edgeCount = 0;
  elements.forEach((element) => {
    const points = (element.geometry || [])
      .map((point) => point.lat !== undefined && point.lon !== undefined && isValidCoordinates(point.lat, point.lon) ? [point.lat, point.lon] as [number, number] : null)
      .filter((point): point is [number, number] => point !== null);
    for (let index = 1; index < points.length; index += 1) {
      const from = points[index - 1];
      const to = points[index];
      const fromId = coordinateKey(from);
      const toId = coordinateKey(to);
      if (fromId === toId) continue;
      if (!nodes.has(fromId)) nodes.set(fromId, { id: fromId, point: from, edges: [] });
      if (!nodes.has(toId)) nodes.set(toId, { id: toId, point: to, edges: [] });
      const weightKm = graphDistance(from, to);
      nodes.get(fromId)?.edges.push({ to: toId, weightKm, geometry: [from, to] });
      nodes.get(toId)?.edges.push({ to: fromId, weightKm, geometry: [to, from] });
      edgeCount += 1;
    }
  });
  return { nodes, edgeCount };
}

function waitForNextTask(): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, 0));
}

export async function getRoadGraphSearch(start: Coordinates, target: Coordinates, signal?: AbortSignal, onProgress?: (edges: Array<[number, number][]>, expandedNodeCount: number) => void): Promise<RoadGraphResult | null> {
  if (!isValidCoordinates(start.latitude, start.longitude) || !isValidCoordinates(target.latitude, target.longitude)) return null;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), ROAD_GRAPH_TIMEOUT_MS);
  const abortRequest = () => controller.abort();
  signal?.addEventListener('abort', abortRequest, { once: true });
  try {
    const response = await fetch(ROAD_GRAPH_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ data: buildRoadGraphQuery(start) }),
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const data = await response.json() as { elements?: unknown } | null;
    if (!data || !Array.isArray(data.elements)) return null;
    const elements = data.elements.filter((element): element is RoadElement => Boolean(element) && typeof element === 'object');
    const graph = buildRoadGraph(elements);
    if (!graph.nodes.size || !graph.edgeCount) return null;
    const startId = nearestGraphNode(graph.nodes, start);
    const targetId = nearestGraphNode(graph.nodes, target);
    if (!startId || !targetId) return null;
    const distances = new Map<string, number>([[startId, 0]]);
    const previous = new Map<string, { nodeId: string; geometry: [number, number][] }>();
    const visited = new Set<string>();
    const exploredEdges: Array<[number, number][]> = [];
    const queue = new MinHeap();
    queue.push({ id: startId, distance: 0 });
    let expandedNodeCount = 0;
    while (queue.size) {
      if (signal?.aborted) return null;
      const current = queue.pop();
      if (!current || visited.has(current.id)) continue;
      visited.add(current.id);
      expandedNodeCount += 1;
      if (current.id === targetId) break;
      const node = graph.nodes.get(current.id);
      if (!node) continue;
      node.edges.forEach((edge) => {
        if (visited.has(edge.to)) return;
        exploredEdges.push(edge.geometry);
        const candidate = current.distance + edge.weightKm;
        if (candidate < (distances.get(edge.to) ?? Number.POSITIVE_INFINITY)) {
          distances.set(edge.to, candidate);
          previous.set(edge.to, { nodeId: current.id, geometry: edge.geometry });
          queue.push({ id: edge.to, distance: candidate });
        }
      });
      if (expandedNodeCount % 100 === 0) {
        onProgress?.(exploredEdges.slice(), expandedNodeCount);
        await waitForNextTask();
      }
    }
    if (!visited.has(targetId)) return null;
    const shortestPath: [number, number][] = [];
    let cursor: string | undefined = targetId;
    while (cursor) {
      const node = graph.nodes.get(cursor);
      if (!node) return null;
      shortestPath.unshift(node.point);
      cursor = previous.get(cursor)?.nodeId;
    }
    return { exploredEdges, shortestPath, expandedNodeCount, nodeCount: graph.nodes.size, edgeCount: graph.edgeCount };
  } finally {
    window.clearTimeout(timeout);
    signal?.removeEventListener('abort', abortRequest);
  }
}

function normalizeFacilities(elements: OverpassElement[], coordinates: Coordinates): NearbyFacility[] {
  return elements.map((element) => {
    const latitude = element.lat ?? element.center?.lat;
    const longitude = element.lon ?? element.center?.lon;
    if (latitude === undefined || longitude === undefined || !isValidCoordinates(latitude, longitude)) return null;
    const tags = element.tags || {};
    return {
      id: `${element.type || 'facility'}-${element.id}`,
      name: tags.name || tags['name:en'] || 'Unnamed healthcare facility',
      type: facilityType(tags),
      latitude,
      longitude,
      address: [tags['addr:housenumber'], tags['addr:street'], tags['addr:city']].filter(Boolean).join(' ') || 'Address unavailable',
      phone: tags.phone || tags['contact:phone'] || tags['contact:mobile'] || tags['phone:mobile'],
      distanceKm: distanceInKm(coordinates, latitude, longitude),
    };
  }).filter((facility): facility is NearbyFacility => facility !== null)
    .filter((facility) => facility.distanceKm <= SEARCH_RADIUS_METERS / 1000)
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, MAX_DISPLAYED_FACILITIES);
}

export async function searchNearbyFacilities(coordinates: Coordinates, specialty = '', signal?: AbortSignal): Promise<NearbyFacility[]> {
  const cacheKey = `${coordinates.latitude.toFixed(4)}:${coordinates.longitude.toFixed(4)}:${specialty.toLowerCase()}`;
  const cached = nearbyCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.facilities;
  nearbyCache.delete(cacheKey);

  const queryBody = new URLSearchParams({ data: buildQuery(coordinates, specialty) });
  const endpoints = getOverpassUrls(coordinates);
  const controllers = endpoints.map(() => new AbortController());
  const abortAll = () => controllers.forEach((controller) => controller.abort());
  let timeoutId = 0;
  let rejectAllFailed: (error: Error) => void = () => undefined;
  let rejectTimeout: (error: Error) => void = () => undefined;
  let rejectAbort: (error: DOMException) => void = () => undefined;
  const failures: Error[] = [];
  let remaining = endpoints.length;

  const allFailed = new Promise<never>((_, reject) => { rejectAllFailed = reject; });
  const timedOut = new Promise<never>((_, reject) => { rejectTimeout = reject; });
  const aborted = new Promise<never>((_, reject) => { rejectAbort = reject; });
  const abortRequest = () => {
    abortAll();
    rejectAbort(new DOMException('The operation was aborted.', 'AbortError'));
  };
  if (signal?.aborted) abortRequest();
  else signal?.addEventListener('abort', abortRequest, { once: true });
  timeoutId = window.setTimeout(() => {
    abortAll();
    rejectTimeout(new Error('The map service is temporarily slow. Please try again.'));
  }, REQUEST_TIMEOUT_MS);

  const requests = endpoints.map(async (endpoint, index) => {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: queryBody,
      signal: controllers[index].signal,
    });
    if (!response.ok) throw new Error(`Nearby healthcare search failed with HTTP ${response.status}.`);
    let data: { elements?: unknown };
    try {
      data = await response.json() as { elements?: unknown };
    } catch {
      throw new Error('The nearby healthcare service returned an invalid response.');
    }
    if (!data || !Array.isArray(data.elements)) throw new Error('The nearby healthcare service returned an invalid response.');
    const elements = data.elements.filter((element): element is OverpassElement => Boolean(element) && typeof element === 'object');
    return normalizeFacilities(elements, coordinates);
  });

  const observedRequests = requests.map((request) => request.catch((error: unknown) => {
    failures.push(error instanceof Error ? error : new Error('Nearby healthcare search failed.'));
    remaining -= 1;
    if (remaining === 0) rejectAllFailed(failures[0]);
    return new Promise<never>(() => undefined);
  }));

  try {
    if (signal?.aborted) throw new DOMException('The operation was aborted.', 'AbortError');
    const facilities = await Promise.race<NearbyFacility[]>([...observedRequests, allFailed, timedOut, aborted]);
    nearbyCache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, facilities });
    return facilities;
  } catch (error) {
    if (signal?.aborted || (error instanceof DOMException && error.name === 'AbortError')) throw error;
    const specificError = failures.find((failure) => failure.message.includes('invalid response') || /HTTP 4(?!29)\d{2}/.test(failure.message));
    if (specificError) throw specificError;
    throw new Error('The nearby healthcare search is unavailable right now. Please try again in a moment.');
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener('abort', abortRequest);
    abortAll();
  }
}

export function getCurrentLocation(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Location detection is not supported in this browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        if (!isValidCoordinates(latitude, longitude)) {
          reject(new Error('Your location is unavailable right now. Please try again or enter a location manually.'));
          return;
        }
        resolve({ latitude, longitude });
      },
      (error) => reject(new Error(error.code === GeolocationPositionError.PERMISSION_DENIED ? 'Location permission was denied. Please allow location access or enter a location manually.' : error.code === GeolocationPositionError.TIMEOUT ? 'Location detection timed out. Please try again or enter a location manually.' : 'Your location is currently unavailable. Please try again or enter a location manually.')),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    );
  });
}

export function buildDirectionsUrl(facility: NearbyFacility): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${facility.latitude},${facility.longitude}`;
}

function haversineDistance(from: Coordinates, to: Coordinates): number {
  return distanceInKm(from, to.latitude, to.longitude);
}

export function runLocalDijkstra(start: Coordinates, target: Coordinates): DijkstraResult {
  const nodes = [
    start,
    { latitude: start.latitude + (target.latitude - start.latitude) / 3, longitude: start.longitude + (target.longitude - start.longitude) / 3 },
    { latitude: start.latitude + ((target.latitude - start.latitude) * 2) / 3, longitude: start.longitude + ((target.longitude - start.longitude) * 2) / 3 },
    target,
  ];
  const distances = nodes.map((_, index) => (index === 0 ? 0 : Number.POSITIVE_INFINITY));
  const previous: Array<number | null> = nodes.map(() => null);
  const visited = new Set<number>();
  const visitedNodes: Coordinates[] = [];

  while (visited.size < nodes.length) {
    let current = -1;
    let shortest = Number.POSITIVE_INFINITY;
    distances.forEach((distance, index) => {
      if (!visited.has(index) && distance < shortest) {
        current = index;
        shortest = distance;
      }
    });
    if (current < 0) break;
    visited.add(current);
    visitedNodes.push(nodes[current]);
    [current - 1, current + 1].filter((index) => index >= 0 && index < nodes.length && !visited.has(index)).forEach((neighbor) => {
      const candidate = distances[current] + haversineDistance(nodes[current], nodes[neighbor]);
      if (candidate < distances[neighbor]) {
        distances[neighbor] = candidate;
        previous[neighbor] = current;
      }
    });
  }

  const path: Coordinates[] = [];
  let cursor: number | null = nodes.length - 1;
  while (cursor !== null) {
    path.unshift(nodes[cursor]);
    cursor = previous[cursor];
  }
  return { visitedNodes, path };
}

export async function getRoadRoute(start: Coordinates, target: Coordinates, signal?: AbortSignal): Promise<RouteResult | null> {
  if (!isValidCoordinates(start.latitude, start.longitude) || !isValidCoordinates(target.latitude, target.longitude)) return null;
  const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${start.longitude},${start.latitude};${target.longitude},${target.latitude}?overview=full&geometries=geojson`, { signal });
  if (!response.ok) return null;
  const data = await response.json() as { routes?: unknown } | null;
  if (!data || !Array.isArray(data.routes)) return null;
  const route = data.routes[0];
  if (!route || typeof route !== 'object') return null;
  const routeData = route as { geometry?: unknown; distance?: unknown; duration?: unknown };
  if (typeof routeData.distance !== 'number' || !Number.isFinite(routeData.distance) || routeData.distance < 0) return null;
  if (typeof routeData.duration !== 'number' || !Number.isFinite(routeData.duration) || routeData.duration < 0) return null;
  if (!routeData.geometry || typeof routeData.geometry !== 'object') return null;
  const coordinates = (routeData.geometry as { coordinates?: unknown }).coordinates;
  if (!Array.isArray(coordinates) || coordinates.length === 0) return null;
  const geometry = coordinates
    .filter((point): point is [number, number] => Array.isArray(point) && point.length === 2 && typeof point[0] === 'number' && typeof point[1] === 'number' && isValidCoordinates(point[1], point[0]))
    .map(([longitude, latitude]) => [latitude, longitude] as [number, number]);
  if (geometry.length < 2) return null;
  return {
    geometry,
    distanceKm: routeData.distance / 1000,
    durationMinutes: routeData.duration / 60,
  };
}
