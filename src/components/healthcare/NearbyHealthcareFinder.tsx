import { useEffect, useMemo, useRef, useState } from 'react';
import { Circle, CircleMarker, MapContainer, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import { LocateFixed, LoaderCircle, Navigation, PhoneCall, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Specialist } from '@/types';
import { buildDirectionsUrl, getCurrentLocation, getRoadGraphSearch, getRoadRoute, normalizePhoneNumber, searchNearbyFacilities, type Coordinates, type NearbyFacility, type RoadGraphResult, type RouteResult } from '@/services/locationService';
import 'leaflet/dist/leaflet.css';

interface NearbyHealthcareFinderProps { specialist?: Specialist }
type FinderState = 'idle' | 'requesting' | 'detected' | 'searching' | 'success' | 'permissionDenied' | 'locationUnavailable' | 'searchError';
type RouteState = 'idle' | 'loading' | 'ready' | 'unavailable';

function MapCamera({ coordinates, facilities, nearest, route, active }: { coordinates: Coordinates | null; facilities: NearbyFacility[]; nearest?: NearbyFacility; route: RouteResult | null; active: boolean }) {
  const map = useMap();
  useEffect(() => {
    if (!coordinates) return;
    if (active) map.flyTo([coordinates.latitude, coordinates.longitude], 14, { duration: 0.8 });
    if (!active && route?.geometry.length) {
      map.fitBounds(route.geometry, { padding: [34, 34], maxZoom: 16, animate: true });
    } else if (!active && facilities.length) {
      const points: [number, number][] = [[coordinates.latitude, coordinates.longitude], ...facilities.map((facility) => [facility.latitude, facility.longitude] as [number, number])];
      map.fitBounds(points, { padding: [28, 28], maxZoom: 15, animate: true });
    }
  }, [active, coordinates, facilities, map, route]);
  useEffect(() => {
    if (nearest && !active) map.flyTo([nearest.latitude, nearest.longitude], 15, { duration: 0.8 });
  }, [active, map, nearest]);
  return nearest ? <NearestFacilityMarker facility={nearest} /> : null;
}

function specialtyFor(specialist?: Specialist): string {
  if (!specialist) return '';
  if (specialist.type.includes('PHYSIOTHERAPIST')) return 'Physiotherapy';
  if (specialist.type.includes('NUTRITION')) return 'Nutrition';
  return specialist.specialization || '';
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

function NearestFacilityMarker({ facility }: { facility: NearbyFacility }) {
  return (
    <CircleMarker
      center={[facility.latitude, facility.longitude]}
      radius={18}
      pathOptions={{ stroke: false, fill: false, fillOpacity: 0, opacity: 0 }}
      eventHandlers={{
        add: (event) => {
          const element = event.target.getElement();
          if (!element) return;
          element.setAttribute('tabindex', '0');
          element.setAttribute('role', 'button');
          element.setAttribute('aria-label', `Open details for ${facility.name}`);
          element.addEventListener('keydown', (keyboardEvent: KeyboardEvent) => {
            if (keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ') {
              keyboardEvent.preventDefault();
              event.target.openPopup();
            }
          });
        },
        mouseover: (event) => event.target.openPopup(),
        click: (event) => event.target.openPopup(),
      }}
    >
      <Popup className="wellcare-facility-popup" autoPanPadding={[16, 16]}><NearestFacilityPopup facility={facility} /></Popup>
    </CircleMarker>
  );
}

function NearestFacilityPopup({ facility }: { facility: NearbyFacility }) {
  const phone = normalizePhoneNumber(facility.phone);
  const address = facility.address !== 'Address unavailable' ? facility.address : '';

  return (
    <div className="wellcare-facility-popup-content">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-700">Nearest Healthcare Facility</p>
      <h3 className="mt-1 text-sm font-extrabold text-ink-900">{facility.name}</h3>
      <p className="mt-1 text-xs font-semibold text-ink-700">{facility.type} · {facility.distanceKm.toFixed(1)} km away</p>
      {address && <p className="mt-2 text-xs leading-4 text-ink-600">{address}</p>}
      {phone ? <a className="btn btn-primary mt-3 min-h-11 w-full" href={`tel:${phone}`} aria-label={`Call ${facility.name}`}><PhoneCall className="h-4 w-4" /> Call Facility</a> : <p className="mt-3 text-xs font-semibold text-ink-500">Phone number unavailable</p>}
      <a className="btn btn-secondary mt-2 min-h-11 w-full" href={buildDirectionsUrl(facility)} target="_blank" rel="noreferrer" aria-label={`Visit ${facility.name}`}><Navigation className="h-4 w-4" /> Visit Facility</a>
    </div>
  );
}

export default function NearbyHealthcareFinder({ specialist }: NearbyHealthcareFinderProps) {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [facilities, setFacilities] = useState<NearbyFacility[]>([]);
  const [state, setState] = useState<FinderState>('idle');
  const [error, setError] = useState('');
  const [searchRadius, setSearchRadius] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [routeState, setRouteState] = useState<RouteState>('idle');
  const [routeProgress, setRouteProgress] = useState(0);
  const [roadGraph, setRoadGraph] = useState<RoadGraphResult | null>(null);
  const [exploredEdges, setExploredEdges] = useState<Array<[number, number][]>>([]);
  const [expandedNodeCount, setExpandedNodeCount] = useState(0);
  const searchController = useRef<AbortController | null>(null);
  const reducedMotion = useReducedMotion();
  const nearest = useMemo(() => facilities.reduce<NearbyFacility | undefined>((closest, facility) => !closest || facility.distanceKm < closest.distanceKm ? facility : closest, undefined), [facilities]);
  const active = state === 'requesting' || state === 'detected' || state === 'searching';
  const exploring = active || Boolean(coordinates && facilities.length && (route || exploredEdges.length));

  const animatedFacilities = useMemo(() => facilities.slice(0, visibleCount), [facilities, visibleCount]);
  const animatedRoute = useMemo(() => route ? route.geometry.slice(0, Math.max(2, Math.ceil(route.geometry.length * routeProgress))) : [], [route, routeProgress]);
  useEffect(() => {
    if (!coordinates || !active || reducedMotion) return;
    setSearchRadius(200);
    const steps = [500, 1000, 1500];
    const timers = steps.map((radius, index) => window.setTimeout(() => setSearchRadius(radius), (index + 1) * 360));
    return () => timers.forEach(window.clearTimeout);
  }, [active, coordinates, reducedMotion]);

  useEffect(() => {
    if (!facilities.length) return;
    setVisibleCount(facilities.length);
  }, [facilities, reducedMotion]);

  useEffect(() => {
    if (!nearest || !coordinates) return;
    let cancelled = false;
    const routeController = new AbortController();
    setRoute(null);
    setRouteState('loading');
    setRouteProgress(0);
    void getRoadRoute(coordinates, { latitude: nearest.latitude, longitude: nearest.longitude }, routeController.signal)
      .then((result) => { if (!cancelled) { setRoute(result); setRouteState(result ? 'ready' : 'unavailable'); } })
      .catch((routeError) => { if (!cancelled && !(routeError instanceof DOMException && routeError.name === 'AbortError')) { setRoute(null); setRouteState('unavailable'); } });
    return () => { cancelled = true; routeController.abort(); };
  }, [coordinates, nearest, reducedMotion]);

  useEffect(() => {
    if (!nearest || !coordinates) return;
    const graphController = new AbortController();
    setRoadGraph(null);
    setExploredEdges([]);
    setExpandedNodeCount(0);
    void getRoadGraphSearch(coordinates, { latitude: nearest.latitude, longitude: nearest.longitude }, graphController.signal, (edges, expanded) => {
      setExploredEdges(edges.slice(0, 1800));
      setExpandedNodeCount(expanded);
    }).then((result) => {
      if (!graphController.signal.aborted && result) {
        setRoadGraph(result);
        setExploredEdges(result.exploredEdges.slice(0, 1800));
        setExpandedNodeCount(result.expandedNodeCount);
      }
    }).catch(() => {
      if (!graphController.signal.aborted) {
        setRoadGraph(null);
        setExploredEdges([]);
        setExpandedNodeCount(0);
      }
    });
    return () => graphController.abort();
  }, [coordinates, nearest]);

  useEffect(() => () => searchController.current?.abort(), []);

  useEffect(() => {
    if (!route) return;
    if (reducedMotion) { setRouteProgress(1); return; }
    setRouteProgress(0);
    const delay = 0;
    let delayTimer = 0;
    let frame = 0;
    const startedAt = performance.now() + delay;
    const duration = Math.max(800, Math.min(1200, route.geometry.length * 4));
    let lastPaint = startedAt;
    const animate = (now: number) => {
      if (now - lastPaint >= 40 || now - startedAt >= duration) {
        lastPaint = now;
        setRouteProgress(Math.min(1, (now - startedAt) / duration));
      }
      if (now - startedAt < duration) frame = window.requestAnimationFrame(animate);
    };
    delayTimer = window.setTimeout(() => { frame = window.requestAnimationFrame(animate); }, delay);
    return () => { window.clearTimeout(delayTimer); window.cancelAnimationFrame(frame); };
  }, [reducedMotion, route]);

  const locateAndSearch = () => {
    searchController.current?.abort();
    const controller = new AbortController();
    searchController.current = controller;
    setError('');
    setFacilities([]);
    setRoute(null);
    setRouteState('idle');
    setVisibleCount(0);
    setSearchRadius(0);
    setRoadGraph(null);
    setExploredEdges([]);
    setExpandedNodeCount(0);
    setState('requesting');
    void getCurrentLocation().then(async (current) => {
      if (controller.signal.aborted) return;
      setCoordinates(current);
      setState('detected');
      setState('searching');
      try {
        setFacilities(await searchNearbyFacilities(current, specialtyFor(specialist), controller.signal));
        if (controller.signal.aborted) return;
        setState('success');
      } catch (searchError) {
        if (controller.signal.aborted) return;
        setError(searchError instanceof Error ? searchError.message : 'Nearby healthcare search failed.');
        setState('searchError');
      }
    }).catch((locationError) => {
      if (controller.signal.aborted) return;
      setError(locationError instanceof Error ? locationError.message : 'Your location is currently unavailable. Please try again.');
      setState(locationError instanceof Error && locationError.message.includes('permission') ? 'permissionDenied' : 'locationUnavailable');
    });
  };

  const statusText = state === 'requesting' ? 'Detecting your location...' : state === 'detected' || state === 'searching' ? 'Searching nearby healthcare...' : '';
  const mapReady = Boolean(coordinates && (active || state === 'success'));

  return (
    <section className="mt-8 border-t border-ink-200 pt-8" aria-labelledby="nearby-healthcare-title">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wide text-accent-700">Next step</p><h2 id="nearby-healthcare-title" className="mt-1 text-2xl font-bold text-ink-900">Find Healthcare Near You</h2><p className="mt-2 max-w-2xl text-sm text-ink-600">Discover real nearby healthcare facilities with a private, one-time location search.</p></div><button type="button" onClick={locateAndSearch} disabled={active} className="btn-primary min-h-12"><LocateFixed className="h-4 w-4" /> Use My Current Location</button></div>
      {statusText && <div className="mt-5 flex items-center gap-3 rounded-xl bg-accent-50 p-4 text-sm text-accent-800" role="status"><LoaderCircle className="h-5 w-5 animate-spin" />{statusText}</div>}
      {error && <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800" role="alert"><p>{error}</p><div className="mt-3 flex flex-wrap gap-3"><button type="button" onClick={locateAndSearch} className="font-semibold underline">Try Again</button><Link to={specialist ? `/book/${specialist.id}` : '/specialists'} className="font-semibold underline">Continue Online</Link></div></div>}
      {state === 'idle' && <div className="mt-5 rounded-xl border border-ink-200 bg-white p-5 text-sm text-ink-600">Your location is requested only after you choose the button. Exact coordinates are used for this search only.</div>}
      {state === 'success' && facilities.length === 0 && <div className="mt-5 rounded-xl border border-ink-200 bg-white p-5 text-sm text-ink-700"><p>No healthcare facilities were found within 1.5 km of your current location.</p><div className="mt-3 flex flex-wrap gap-3"><button type="button" onClick={locateAndSearch} className="font-semibold text-accent-700 underline">Try Again</button><Link to={specialist ? `/book/${specialist.id}` : '/specialists'} className="font-semibold text-accent-700 underline">Continue Online</Link></div></div>}
      {mapReady && coordinates && <div className={`wellcare-nav-map mt-5 overflow-hidden rounded-2xl border border-ink-200 ${exploring ? 'wellcare-nav-map--dark' : ''}`}><MapContainer center={[coordinates.latitude, coordinates.longitude]} zoom={14} scrollWheelZoom className="h-[430px] w-full"><TileLayer attribution="© OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /><MapCamera coordinates={coordinates} facilities={facilities} nearest={nearest} route={route} active={active} /><Circle center={[coordinates.latitude, coordinates.longitude]} radius={searchRadius || 80} pathOptions={{ color: '#3b82f6', fillColor: '#2563eb', fillOpacity: 0.08, weight: 1, className: exploring ? 'wellcare-search-ring' : '' }} />{exploredEdges.map(([from, to], index) => <Polyline key={`explore-${index}`} positions={[from, to]} pathOptions={{ color: '#38bdf8', weight: 2, opacity: 0.82, className: 'wellcare-exploration-line' }} />)}<CircleMarker center={[coordinates.latitude, coordinates.longitude]} pathOptions={{ color: exploring ? '#86efac' : '#60a5fa', fillColor: exploring ? '#22c55e' : '#2563eb', fillOpacity: 1, className: exploring ? 'wellcare-location-dot' : '' }} radius={8}><Popup>Your current location</Popup></CircleMarker>{animatedFacilities.map((facility) => <CircleMarker key={facility.id} center={[facility.latitude, facility.longitude]} pathOptions={{ color: facility.id === nearest?.id ? '#ef4444' : '#2563eb', fillColor: facility.id === nearest?.id ? '#ef4444' : '#60a5fa', fillOpacity: 0.95, className: facility.id === nearest?.id ? 'wellcare-destination-marker' : 'wellcare-facility-marker' }} radius={facility.id === nearest?.id ? 12 : 7}><Popup><strong>{facility.name}</strong><br />{facility.type}<br />{facility.distanceKm.toFixed(1)} km away</Popup></CircleMarker>)}{animatedRoute.length > 1 && <Polyline positions={animatedRoute} pathOptions={{ color: '#22c55e', weight: 5, opacity: 0.92, className: 'wellcare-route-line' }} />}</MapContainer>{exploring && <div className="wellcare-nav-hud" aria-live="polite"><div><span>ALGORITHM</span><strong>{roadGraph ? 'DIJKSTRA' : 'ROUTE SEARCH'}</strong></div><div><span>EXPANDED</span><strong>{expandedNodeCount}</strong></div><div><span className={route ? 'wellcare-distance-ready' : ''}>DIST</span><strong>{route ? `${route.distanceKm.toFixed(1)} km` : '-'}</strong></div></div>}{route && !exploring && <div className="wellcare-route-badge">REAL OSRM ROAD ROUTE</div>}</div>}
      {state === 'success' && facilities.length > 0 && nearest && <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]"><div className="rounded-2xl border border-accent-200 bg-accent-50 p-5"><p className="text-xs font-semibold uppercase tracking-wide text-accent-700">Nearest Healthcare Facility</p><h3 className="mt-2 text-lg font-bold text-ink-900">{nearest.name}</h3><p className="mt-1 text-sm text-ink-700">{nearest.type} · {nearest.distanceKm.toFixed(1)} km away</p><p className="mt-2 text-sm text-ink-600">{nearest.address}</p>{route && <p className="mt-2 text-xs text-ink-500">Road route: {route.distanceKm.toFixed(1)} km · about {Math.round(route.durationMinutes)} min</p>}{routeState === 'unavailable' && <p className="mt-2 text-xs font-semibold text-amber-700">Road route unavailable right now. Facility results remain available.</p>}<a className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-700" href={buildDirectionsUrl(nearest)} target="_blank" rel="noreferrer"><Navigation className="h-4 w-4" /> Visit Facility</a></div><div className="rounded-2xl border border-ink-200 bg-white p-5"><p className="text-sm text-ink-600">Prefer to speak with a WellCare specialist online?</p><Link to={specialist ? `/book/${specialist.id}` : '/specialists'} className="mt-4 inline-flex items-center gap-2 font-semibold text-accent-700"><Wifi className="h-4 w-4" /> Continue Online</Link></div></div>}
    </section>
  );
}
