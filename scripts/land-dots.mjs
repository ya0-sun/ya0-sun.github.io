import { geoContains } from "d3-geo";
import { feature } from "topojson-client";
import { readFileSync, writeFileSync } from "fs";
const t = JSON.parse(readFileSync("node_modules/world-atlas/land-50m.json"));
const land = feature(t, t.objects.land);
const out = []; const step = 1.0;
for (let lat = -84; lat <= 84; lat += step) {
  const dl = step / Math.cos(lat * Math.PI / 180);
  for (let lon = -180; lon < 180; lon += dl) if (geoContains(land, [lon, lat])) out.push(+lon.toFixed(1), +lat.toFixed(1));
}
writeFileSync("src/data/land-dots.json", JSON.stringify(out));
console.log(out.length / 2, "dots");
