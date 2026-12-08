import { aq as group, ad as range } from "./_page.js";
import { i as index } from "./d3-geo.js";
function geoPolygons(projection, object) {
  const polygons = [];
  let ring = [];
  const context = {
    beginPath() {
    },
    moveTo(x, y) {
      ring = [[x, y]];
    },
    lineTo(x, y) {
      ring.push([x, y]);
    },
    closePath() {
      if (ring.length > 2)
        polygons.push([ring]);
      ring = [];
    },
    arc() {
    }
  };
  index(projection, context)(object);
  return polygons;
}
function clipToConvex(subject, clip) {
  let area = 0;
  for (let i = 0, n = clip.length; i < n; i++) {
    const [x, y] = clip[i];
    const [nx, ny] = clip[(i + 1) % n];
    area += x * ny - nx * y;
  }
  const sign = Math.sign(area);
  let output = subject;
  for (let i = 0, n = clip.length; i < n && output.length; i++) {
    const [ax, ay] = clip[i];
    const [bx, by] = clip[(i + 1) % n];
    if (ax === bx && ay === by)
      continue;
    const side = ([x, y]) => sign * ((bx - ax) * (y - ay) - (by - ay) * (x - ax));
    const input = output;
    output = [];
    for (let j = 0; j < input.length; j++) {
      const current = input[j];
      const previous = input[(j + input.length - 1) % input.length];
      const sc = side(current);
      const sp = side(previous);
      if (sp >= 0 !== sc >= 0) {
        const t = sp / (sp - sc);
        output.push([
          previous[0] + t * (current[0] - previous[0]),
          previous[1] + t * (current[1] - previous[1])
        ]);
      }
      if (sc >= 0)
        output.push(current);
    }
  }
  return output;
}
function spreadApart(points) {
  const spread = points.map(([x, y]) => [x, y]);
  const shared = group(range(points.length), (i) => `${points[i][0]},${points[i][1]}`);
  for (const indexes of shared.values()) {
    if (indexes.length === 1)
      continue;
    indexes.forEach((i, k) => {
      const angle = 2 * Math.PI * k / indexes.length;
      spread[i] = [points[i][0] + Math.cos(angle), points[i][1] + Math.sin(angle)];
    });
  }
  return spread;
}
function ringsToPath(rings) {
  return rings.map((ring) => `M${ring.join("L")}Z`).join("");
}
export {
  clipToConvex as c,
  geoPolygons as g,
  ringsToPath as r,
  spreadApart as s
};
