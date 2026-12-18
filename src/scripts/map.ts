// Contact map. Flat, dark, top-down; driven by scroll it tilts and buildings rise like a relief maquette.
// Starts once most of the map is on screen and reaches the raised state when the map is centred in the viewport.
// Desktop only (any pointer, touch laptops included), loaded lazily near the viewport. Mobile keeps the static image.
import { shared } from '../i18n/content';

const wrap = document.querySelector<HTMLElement>('[data-map]');
const DESKTOP = '(min-width: 1024px)';

if (wrap && matchMedia(DESKTOP).matches) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); init(wrap); }
  }, { rootMargin: '400px' });
  io.observe(wrap);
}

const C = { bg: '#141210', park: '#1b1917', road: '#2a2521', roadMajor: '#332d28', building: '#2b2622', buildingTop: '#3a332d', water: '#121110', accent: '#8a3322' };

async function init(wrap: HTMLElement) {
  const [mod] = await Promise.all([import('maplibre-gl'), import('maplibre-gl/dist/maplibre-gl.css')]);
  const maplibregl = ((mod as any).Map ? mod : (mod as any).default) as typeof import('maplibre-gl');
  // the worker ships as a self-contained file in public/ (copied from maplibre-gl/dist, keep in step with the package version)
  maplibregl.setWorkerUrl(new URL(wrap.dataset.worker!, location.href).href);
  const center = shared.lngLat;

  const map = new maplibregl.Map({
    container: wrap.querySelector<HTMLElement>('[data-map-gl]')!,
    center: [center[0] + 0.0002, center[1] - 0.0001],
    zoom: 16.6,
    pitch: 0,
    bearing: -18,
    interactive: false,
    attributionControl: false,
    style: {
      version: 8,
      sources: {
        // self-hosted extract of OpenMapTiles data (from OpenFreeMap) for the few hundred metres around the restaurant:
        // no third-party request at runtime, and it also works inside the sandboxed preview. Feature property `l` = source layer.
        omt: { type: 'geojson', data: new URL(wrap.dataset.mapdata!, location.href).href },
        home: { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [shared.footprint as unknown as [number, number][]] } } },
      },
      layers: [
        { id: 'bg', type: 'background', paint: { 'background-color': C.bg } },
        { id: 'park', type: 'fill', source: 'omt', filter: ['==', ['get', 'l'], 'landcover'], paint: { 'fill-color': C.park } },
        { id: 'park2', type: 'fill', source: 'omt', filter: ['==', ['get', 'l'], 'park'], paint: { 'fill-color': C.park } },
        { id: 'water', type: 'fill', source: 'omt', filter: ['==', ['get', 'l'], 'water'], paint: { 'fill-color': C.water } },
        { id: 'roads', type: 'line', source: 'omt', filter: ['==', ['get', 'l'], 'transportation'], paint: { 'line-color': ['match', ['get', 'class'], ['primary', 'secondary', 'tertiary'], C.roadMajor, C.road], 'line-width': ['interpolate', ['linear'], ['zoom'], 14, 1, 18, ['match', ['get', 'class'], ['path', 'track'], 1.2, 9]] } },
        { id: 'buildings', type: 'fill-extrusion', source: 'omt', filter: ['==', ['get', 'l'], 'building'], paint: { 'fill-extrusion-color': C.building, 'fill-extrusion-height': 0, 'fill-extrusion-opacity': 0.95, 'fill-extrusion-vertical-gradient': true } },
        { id: 'home', type: 'fill-extrusion', source: 'home', paint: { 'fill-extrusion-color': C.accent, 'fill-extrusion-height': 0, 'fill-extrusion-opacity': 1 } },
      ],
    },
  });

  map.on('load', () => wrap.classList.add('gl-ready'));

  // restaurant logo floating above the building, shown in the raised (hover) state
  const fp = shared.footprint as unknown as [number, number][];
  const mid: [number, number] = [fp.reduce((a, p) => a + p[0], 0) / fp.length, fp.reduce((a, p) => a + p[1], 0) / fp.length];
  const pin = document.createElement('div');
  pin.className = 'map-logo';
  pin.innerHTML = `<span><img alt="Da Andrea" src="${document.querySelector<HTMLImageElement>('.logo img')?.src ?? ''}"><i></i></span>`;
  new maplibregl.Marker({ element: pin, anchor: 'bottom' }).setLngLat(mid).addTo(map);

  // k = 0 (flat) … 1 (maquette), from scroll position
  const setK = (k: number) => {
    map.setPaintProperty('buildings', 'fill-extrusion-height', ['*', ['coalesce', ['get', 'render_height'], 8], k]);
    map.setPaintProperty('home', 'fill-extrusion-height', 14 * k);
    map.jumpTo({ pitch: 55 * k, bearing: -18 - 20 * k, zoom: 16.6 + 0.3 * k });
    wrap.classList.toggle('is-up', k > 0.8);
  };
  const progress = () => {
    const r = wrap.getBoundingClientRect(), vh = innerHeight;
    const start = vh - r.height * 0.6;            // ~60 % of the map visible
    const end = Math.min(start - 1, (vh - r.height) / 2); // map centred on screen
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
    return p * p * (3 - 2 * p);                   // smoothstep
  };
  let last = -1, raf = 0;
  const update = () => {
    raf = 0;
    const k = Math.round(progress() * 1000) / 1000;
    if (k !== last) { last = k; setK(k); }
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
  map.on('load', () => { update(); addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue); });
}
