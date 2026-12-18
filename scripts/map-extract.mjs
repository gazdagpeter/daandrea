// One-off: turn downloaded OpenFreeMap z14 tiles (public/map-tiles/14/x/y.pbf) into public/map-data.geojson.
// Needs @mapbox/vector-tile, pbf, @turf/bbox-clip (run from a scratch folder). Usage: node map-extract.mjs <tiles-dir> <out.geojson>
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';
import fs from 'fs';
import bboxClip from '@turf/bbox-clip';
const dir = process.argv[2], out = process.argv[3];
const [W,S,E,N] = [17.0848, 48.1508, 17.0978, 48.1588]; // ~ 480 x 450 m around the restaurant
const keep = { landcover: ['class'], park: ['class'], water: ['class'], transportation: ['class'], building: ['render_height'] };
const feats = [];
const r6 = (c) => Array.isArray(c[0]) ? c.map(r6) : [Math.round(c[0]*1e6)/1e6, Math.round(c[1]*1e6)/1e6];
const bbox = (c, b=[180,90,-180,-90]) => { if (typeof c[0] === 'number') { b[0]=Math.min(b[0],c[0]);b[1]=Math.min(b[1],c[1]);b[2]=Math.max(b[2],c[0]);b[3]=Math.max(b[3],c[1]); } else c.forEach(x=>bbox(x,b)); return b; };
for (const x of fs.readdirSync(`${dir}/14`)) for (const f of fs.readdirSync(`${dir}/14/${x}`)) {
  const y = parseInt(f), tile = new VectorTile(new Pbf(fs.readFileSync(`${dir}/14/${x}/${f}`)));
  for (const [name, props] of Object.entries(keep)) {
    const layer = tile.layers[name]; if (!layer) continue;
    for (let i = 0; i < layer.length; i++) {
      let g = layer.feature(i).toGeoJSON(+x, y, 14);
      if (g.geometry.type.includes('Point')) continue;
      if (name !== 'building') { g = bboxClip(g, [W, S, E, N]); if (!g.geometry.coordinates.length) continue; }
      const p = { l: name }; for (const k of props) if (g.properties[k] != null) p[k] = g.properties[k];
      // split multi-geometries so each building can be kept or dropped on its own
      const parts = g.geometry.type.startsWith('Multi') ? g.geometry.coordinates.map((c) => ({ type: g.geometry.type.slice(5), coordinates: c })) : [g.geometry];
      for (const geom of parts) {
        const b = bbox(geom.coordinates);
        if (b[2] < W || b[0] > E || b[3] < S || b[1] > N) continue;
        feats.push({ type: 'Feature', properties: p, geometry: { type: geom.type, coordinates: r6(geom.coordinates) } });
      }
    }
  }
}
fs.writeFileSync(out, JSON.stringify({ type: 'FeatureCollection', features: feats }));
console.log(feats.length, fs.statSync(out).size);
