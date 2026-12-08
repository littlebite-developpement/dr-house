import { x as props_id, g as derived, a as spread_props, w as bind_props, e as ensure_array_like } from "./root.js";
import { c as createId, C as ClipPath_svg, a as ClipPath_canvas, p as path, e as extent, l as linearClosed, g as getChartContext, b as getGeoContext, P as Path_svg, d as Path_canvas, f as getLayerContext, h as getFacetPanel, i as getLayerIsometric, j as invertMatrix, m as max$1, k as pointRadial, n as applyMatrix, o as accessor, q as greatest, s as sum, G as Group_svg, r as Group_canvas } from "./_page.js";
import { D as Delaunay, a as area, c as centroid$1 } from "./d3-polygon.js";
import { i as index, r as rotation, s as stereographic, c as centroid, d as distance, t as transform, a as area$1 } from "./d3-geo.js";
import { clsx } from "clsx";
import { r as ringsToPath, s as spreadApart, c as clipToConvex, g as geoPolygons } from "./polygon.js";
function CircleClipPath_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      ClipPath,
      id = createId("clipPath-", uid),
      cx = 0,
      cy = 0,
      r,
      disabled = false,
      invert = false,
      children
    } = $$props;
    const path2 = derived(() => `M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 Z`);
    if (ClipPath) {
      $$renderer2.push("<!--[-->");
      ClipPath($$renderer2, { id, disabled, invert, children, path: path2() });
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
  });
}
function CircleClipPath_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  CircleClipPath_base($$renderer, spread_props([{ ClipPath: ClipPath_svg }, props]));
}
function CircleClipPath_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  CircleClipPath_base($$renderer, spread_props([{ ClipPath: ClipPath_canvas }, props]));
}
function geoCurvePath(projection, curve, context) {
  const pathContext = path();
  const geoPath = index(projection, curveContext(curve(pathContext)));
  const fn = (object) => {
    geoPath(object);
    return context === void 0 ? pathContext + "" : void 0;
  };
  Object.setPrototypeOf(fn, geoPath);
  return fn;
}
function curveContext(curve) {
  return {
    beginPath() {
    },
    moveTo(x, y) {
      curve.lineStart();
      curve.point(x, y);
    },
    arc(x, y, radius, startAngle, endAngle, anticlockwise) {
    },
    lineTo(x, y) {
      curve.point(x, y);
    },
    closePath() {
      curve.lineEnd();
    }
  };
}
const pi = Math.PI;
const halfPi = pi / 2;
const degrees = 180 / pi;
const radians = pi / 180;
const atan2 = Math.atan2;
const cos = Math.cos;
const max = Math.max;
const min = Math.min;
const sin = Math.sin;
const sign = Math.sign || function(x) {
  return x > 0 ? 1 : x < 0 ? -1 : 0;
};
const sqrt = Math.sqrt;
function asin(x) {
  return x > 1 ? halfPi : x < -1 ? -halfPi : Math.asin(x);
}
function cartesianDot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cartesianCross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
}
function cartesianAdd(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}
function cartesianNormalize(d) {
  var l = sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
  return [d[0] / l, d[1] / l, d[2] / l];
}
function spherical(cartesian2) {
  return [
    atan2(cartesian2[1], cartesian2[0]) * degrees,
    asin(max(-1, min(1, cartesian2[2]))) * degrees
  ];
}
function cartesian(coordinates) {
  const lambda = coordinates[0] * radians, phi = coordinates[1] * radians, cosphi = cos(phi);
  return [cosphi * cos(lambda), cosphi * sin(lambda), sin(phi)];
}
function excess(triangle) {
  triangle = triangle.map((p) => cartesian(p));
  return cartesianDot(triangle[0], cartesianCross(triangle[2], triangle[1]));
}
function geoDelaunay(points) {
  const delaunay = geo_delaunay_from(points), triangles = geo_triangles(delaunay), edges = geo_edges(triangles, points), neighbors = geo_neighbors(triangles, points.length), find = geo_find(neighbors, points), circumcenters = geo_circumcenters(triangles, points), { polygons, centers } = geo_polygons(circumcenters, triangles, points), mesh = geo_mesh(polygons), hull = geo_hull(triangles, points), urquhart = geo_urquhart(edges, triangles);
  return {
    delaunay,
    edges,
    triangles,
    centers,
    neighbors,
    polygons,
    mesh,
    hull,
    urquhart,
    find
  };
}
function geo_find(neighbors, points) {
  function distance2(a, b) {
    let x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2];
    return x * x + y * y + z * z;
  }
  return function find(x, y, next) {
    if (next === void 0) next = 0;
    let cell, dist, found = next;
    const xyz = cartesian([x, y]);
    do {
      cell = next;
      next = null;
      dist = distance2(xyz, cartesian(points[cell]));
      neighbors[cell].forEach((i) => {
        let ndist = distance2(xyz, cartesian(points[i]));
        if (ndist < dist) {
          dist = ndist;
          next = i;
          found = i;
          return;
        }
      });
    } while (next !== null);
    return found;
  };
}
function geo_delaunay_from(points) {
  if (points.length < 2) return {};
  let pivot = 0;
  while (isNaN(points[pivot][0] + points[pivot][1]) && pivot++ < points.length) ;
  const r = rotation(points[pivot]), projection = stereographic().translate([0, 0]).scale(1).rotate(r.invert([180, 0]));
  points = points.map(projection);
  const zeros = [];
  let max2 = 1;
  for (let i = 0, n = points.length; i < n; i++) {
    let m = points[i][0] ** 2 + points[i][1] ** 2;
    if (!isFinite(m) || m > 1e32) zeros.push(i);
    else if (m > max2) max2 = m;
  }
  const FAR = 1e6 * sqrt(max2);
  zeros.forEach((i) => points[i] = [FAR, 0]);
  points.push([0, FAR]);
  points.push([-FAR, 0]);
  points.push([0, -FAR]);
  const delaunay = Delaunay.from(points);
  delaunay.projection = projection;
  const { triangles, halfedges, inedges } = delaunay;
  for (let i = 0, l = halfedges.length; i < l; i++) {
    if (halfedges[i] < 0) {
      const j = i % 3 == 2 ? i - 2 : i + 1;
      const k = i % 3 == 0 ? i + 2 : i - 1;
      const a = halfedges[j];
      const b = halfedges[k];
      halfedges[a] = b;
      halfedges[b] = a;
      halfedges[j] = halfedges[k] = -1;
      triangles[i] = triangles[j] = triangles[k] = pivot;
      inedges[triangles[a]] = a % 3 == 0 ? a + 2 : a - 1;
      inedges[triangles[b]] = b % 3 == 0 ? b + 2 : b - 1;
      i += 2 - i % 3;
    } else if (triangles[i] > points.length - 3 - 1) {
      triangles[i] = pivot;
    }
  }
  return delaunay;
}
function geo_edges(triangles, points) {
  const _index = /* @__PURE__ */ new Set();
  if (points.length === 2) return [[0, 1]];
  triangles.forEach((tri) => {
    if (tri[0] === tri[1]) return;
    if (excess(tri.map((i) => points[i])) < 0) return;
    for (let i = 0, j; i < 3; i++) {
      j = (i + 1) % 3;
      _index.add(extent([tri[i], tri[j]]).join("-"));
    }
  });
  return Array.from(_index, (d) => d.split("-").map(Number));
}
function geo_triangles(delaunay) {
  const { triangles } = delaunay;
  if (!triangles) return [];
  const geo_triangles2 = [];
  for (let i = 0, n = triangles.length / 3; i < n; i++) {
    const a = triangles[3 * i], b = triangles[3 * i + 1], c = triangles[3 * i + 2];
    if (a !== b && b !== c) {
      geo_triangles2.push([a, c, b]);
    }
  }
  return geo_triangles2;
}
function geo_circumcenters(triangles, points) {
  return triangles.map((tri) => {
    const c = tri.map((i) => points[i]).map(cartesian), V = cartesianAdd(
      cartesianAdd(cartesianCross(c[1], c[0]), cartesianCross(c[2], c[1])),
      cartesianCross(c[0], c[2])
    );
    return spherical(cartesianNormalize(V));
  });
}
function geo_neighbors(triangles, npoints) {
  const neighbors = [];
  triangles.forEach((tri) => {
    for (let j = 0; j < 3; j++) {
      const a = tri[j], b = tri[(j + 1) % 3];
      neighbors[a] = neighbors[a] || [];
      neighbors[a].push(b);
    }
  });
  if (triangles.length === 0) {
    if (npoints === 2) neighbors[0] = [1], neighbors[1] = [0];
    else if (npoints === 1) neighbors[0] = [];
  }
  return neighbors;
}
function geo_polygons(circumcenters, triangles, points) {
  const polygons = [];
  const centers = circumcenters.slice();
  if (triangles.length === 0) {
    if (points.length < 2) return { polygons, centers };
    if (points.length === 2) {
      const a = cartesian(points[0]), b = cartesian(points[1]), m = cartesianNormalize(cartesianAdd(a, b)), d = cartesianNormalize(cartesianCross(a, b)), c = cartesianCross(m, d);
      const poly = [
        m,
        cartesianCross(m, c),
        cartesianCross(cartesianCross(m, c), c),
        cartesianCross(cartesianCross(cartesianCross(m, c), c), c)
      ].map(spherical).map(supplement);
      return polygons.push(poly), polygons.push(poly.slice().reverse()), { polygons, centers };
    }
  }
  triangles.forEach((tri, t) => {
    for (let j = 0; j < 3; j++) {
      const a = tri[j], b = tri[(j + 1) % 3], c = tri[(j + 2) % 3];
      polygons[a] = polygons[a] || [];
      polygons[a].push([b, c, t, [a, b, c]]);
    }
  });
  const reordered = polygons.map((poly) => {
    const p = [poly[0][2]];
    let k = poly[0][1];
    for (let i = 1; i < poly.length; i++) {
      for (let j = 0; j < poly.length; j++) {
        if (poly[j][0] == k) {
          k = poly[j][1];
          p.push(poly[j][2]);
          break;
        }
      }
    }
    if (p.length > 2) {
      return p;
    } else if (p.length == 2) {
      const R0 = o_midpoint(
        points[poly[0][3][0]],
        points[poly[0][3][1]],
        centers[p[0]]
      ), R1 = o_midpoint(
        points[poly[0][3][2]],
        points[poly[0][3][0]],
        centers[p[0]]
      );
      const i0 = supplement(R0), i1 = supplement(R1);
      return [p[0], i1, p[1], i0];
    }
  });
  function supplement(point) {
    let f = -1;
    centers.slice(triangles.length, Infinity).forEach((p, i) => {
      if (p[0] === point[0] && p[1] === point[1]) f = i + triangles.length;
    });
    if (f < 0) f = centers.length, centers.push(point);
    return f;
  }
  return { polygons: reordered, centers };
}
function o_midpoint(a, b, c) {
  a = cartesian(a);
  b = cartesian(b);
  c = cartesian(c);
  const s = sign(cartesianDot(cartesianCross(b, a), c));
  return spherical(cartesianNormalize(cartesianAdd(a, b)).map((d) => s * d));
}
function geo_mesh(polygons) {
  const mesh = [];
  polygons.forEach((poly) => {
    if (!poly) return;
    let p = poly[poly.length - 1];
    for (let q of poly) {
      if (q > p) mesh.push([p, q]);
      p = q;
    }
  });
  return mesh;
}
function geo_urquhart(edges, triangles) {
  return function(distances) {
    const _lengths = /* @__PURE__ */ new Map(), _urquhart = /* @__PURE__ */ new Map();
    edges.forEach((edge, i) => {
      const u = edge.join("-");
      _lengths.set(u, distances[i]);
      _urquhart.set(u, true);
    });
    triangles.forEach((tri) => {
      let l = 0, remove = -1;
      for (let j = 0; j < 3; j++) {
        let u = extent([tri[j], tri[(j + 1) % 3]]).join("-");
        if (_lengths.get(u) > l) {
          l = _lengths.get(u);
          remove = u;
        }
      }
      _urquhart.set(remove, false);
    });
    return edges.map((edge) => _urquhart.get(edge.join("-")));
  };
}
function geo_hull(triangles, points) {
  const _hull = /* @__PURE__ */ new Set(), hull = [];
  triangles.map((tri) => {
    if (excess(tri.map((i) => points[i > points.length ? 0 : i])) > 1e-12)
      return;
    for (let i = 0; i < 3; i++) {
      let e = [tri[i], tri[(i + 1) % 3]], code = `${e[0]}-${e[1]}`;
      if (_hull.has(code)) _hull.delete(code);
      else _hull.add(`${e[1]}-${e[0]}`);
    }
  });
  const _index = /* @__PURE__ */ new Map();
  let start;
  _hull.forEach((e) => {
    e = e.split("-").map(Number);
    _index.set(e[0], e[1]);
    start = e[0];
  });
  if (start === void 0) return hull;
  let next = start;
  do {
    hull.push(next);
    let n = _index.get(next);
    _index.set(next, -1);
    next = n;
  } while (next > -1 && next !== start);
  return hull;
}
function geoVoronoi(data) {
  const v = function(data2) {
    v.delaunay = null;
    v._data = data2;
    if (typeof v._data === "object" && v._data.type === "FeatureCollection") {
      v._data = v._data.features;
    }
    if (typeof v._data === "object") {
      const temp = v._data.map((d) => [v._vx(d), v._vy(d), d]).filter((d) => isFinite(d[0] + d[1]));
      v.points = temp.map((d) => [d[0], d[1]]);
      v.valid = temp.map((d) => d[2]);
      v.delaunay = geoDelaunay(v.points);
    }
    return v;
  };
  v._vx = function(d) {
    if (typeof d == "object" && "type" in d) {
      return centroid(d)[0];
    }
    if (0 in d) return d[0];
  };
  v._vy = function(d) {
    if (typeof d == "object" && "type" in d) {
      return centroid(d)[1];
    }
    if (1 in d) return d[1];
  };
  v.x = function(f) {
    if (!f) return v._vx;
    v._vx = f;
    return v;
  };
  v.y = function(f) {
    if (!f) return v._vy;
    v._vy = f;
    return v;
  };
  v.polygons = function(data2) {
    if (data2 !== void 0) {
      v(data2);
    }
    if (!v.delaunay) return false;
    const coll = {
      type: "FeatureCollection",
      features: []
    };
    if (v.valid.length === 0) return coll;
    v.delaunay.polygons.forEach(
      (poly, i) => coll.features.push({
        type: "Feature",
        geometry: !poly ? null : {
          type: "Polygon",
          coordinates: [
            [...poly, poly[0]].map((i2) => v.delaunay.centers[i2])
          ]
        },
        properties: {
          site: v.valid[i],
          sitecoordinates: v.points[i],
          neighbours: v.delaunay.neighbors[i]
          // not part of the public API
        }
      })
    );
    if (v.valid.length === 1)
      coll.features.push({
        type: "Feature",
        geometry: { type: "Sphere" },
        properties: {
          site: v.valid[0],
          sitecoordinates: v.points[0],
          neighbours: []
        }
      });
    return coll;
  };
  v.triangles = function(data2) {
    if (data2 !== void 0) {
      v(data2);
    }
    if (!v.delaunay) return false;
    return {
      type: "FeatureCollection",
      features: v.delaunay.triangles.map((tri, index2) => {
        tri = tri.map((i) => v.points[i]);
        tri.center = v.delaunay.centers[index2];
        return tri;
      }).filter((tri) => excess(tri) > 0).map((tri) => ({
        type: "Feature",
        properties: {
          circumcenter: tri.center
        },
        geometry: {
          type: "Polygon",
          coordinates: [[...tri, tri[0]]]
        }
      }))
    };
  };
  v.links = function(data2) {
    if (data2 !== void 0) {
      v(data2);
    }
    if (!v.delaunay) return false;
    const _distances = v.delaunay.edges.map(
      (e) => distance(v.points[e[0]], v.points[e[1]])
    ), _urquart = v.delaunay.urquhart(_distances);
    return {
      type: "FeatureCollection",
      features: v.delaunay.edges.map((e, i) => ({
        type: "Feature",
        properties: {
          source: v.valid[e[0]],
          target: v.valid[e[1]],
          length: _distances[i],
          urquhart: !!_urquart[i]
        },
        geometry: {
          type: "LineString",
          coordinates: [v.points[e[0]], v.points[e[1]]]
        }
      }))
    };
  };
  v.mesh = function(data2) {
    if (data2 !== void 0) {
      v(data2);
    }
    if (!v.delaunay) return false;
    return {
      type: "MultiLineString",
      coordinates: v.delaunay.edges.map((e) => [
        v.points[e[0]],
        v.points[e[1]]
      ])
    };
  };
  v.cellMesh = function(data2) {
    if (data2 !== void 0) {
      v(data2);
    }
    if (!v.delaunay) return false;
    const { centers, polygons } = v.delaunay;
    const coordinates = [];
    for (const p of polygons) {
      if (!p) continue;
      for (let n = p.length, p0 = p[n - 1], p1 = p[0], i = 0; i < n; p0 = p1, p1 = p[++i]) {
        if (p1 > p0) {
          coordinates.push([centers[p0], centers[p1]]);
        }
      }
    }
    return {
      type: "MultiLineString",
      coordinates
    };
  };
  v._found = void 0;
  v.find = function(x, y, radius) {
    v._found = v.delaunay.find(x, y, v._found);
    if (!radius || distance([x, y], v.points[v._found]) < radius)
      return v._found;
  };
  v.hull = function(data2) {
    if (data2 !== void 0) {
      v(data2);
    }
    const hull = v.delaunay.hull, points = v.points;
    return hull.length === 0 ? null : {
      type: "Polygon",
      coordinates: [[...hull.map((i) => points[i]), points[hull[0]]]]
    };
  };
  return data ? v(data) : v;
}
function GeoPath_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Path,
      geoTransform,
      geojson,
      tooltip,
      curve = linearClosed,
      onclick,
      onpointerenter,
      onpointermove,
      onpointerleave,
      class: className,
      ref: refProp = void 0,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    const geo = getGeoContext();
    const projection = derived(() => geoTransform && geo.projection ? transform(geoTransform(geo.projection)) : geo.projection);
    const geoPath = derived(() => {
      if (!projection()) return;
      if (curve === linearClosed) {
        return index(projection());
      }
      return geoCurvePath(projection(), curve);
    });
    const pathData = derived(() => geojson ? geoPath()?.(geojson) ?? "" : "");
    function _onClick(e) {
      onclick?.(e, geoPath());
    }
    function _onPointerEnter(e) {
      onpointerenter?.(e);
      if (tooltip) {
        ctx?.tooltip.show(e, geojson);
      }
    }
    function _onPointerMove(e) {
      onpointermove?.(e);
      if (tooltip) {
        ctx.tooltip.show(e, geojson);
      }
    }
    function _onPointerLeave(e) {
      onpointerleave?.(e);
      if (tooltip) {
        ctx.tooltip.hide();
      }
    }
    if (children) {
      $$renderer2.push("<!--[0-->");
      children($$renderer2, { geoPath: geoPath() });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      if (Path) {
        $$renderer2.push("<!--[-->");
        Path($$renderer2, spread_props([
          { pathData: pathData() },
          restProps,
          onclick && { onclick: _onClick },
          (tooltip || onpointerenter) && { onpointerenter: _onPointerEnter },
          (tooltip || onpointermove) && { onpointermove: _onPointerMove },
          (tooltip || onpointerleave) && { onpointerleave: _onPointerLeave },
          { class: clsx("lc-geo-path", className), pathRef: refProp }
        ]));
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function GeoPath_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const ctx = getChartContext();
    GeoPath_base($$renderer2, spread_props([
      { Path: props.z != null && ctx.isometric?.PathExtruded || Path_svg },
      props
    ]));
  });
}
function GeoPath_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  GeoPath_base($$renderer, spread_props([{ Path: Path_canvas }, props]));
}
function GeoPath($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      GeoPath_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      GeoPath_canvas($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function clipToCircle(polygon, center, r) {
  const steps = 48;
  const circle = Array.from({ length: steps }, (_, i) => {
    const a = i / steps * 2 * Math.PI;
    return [center[0] + r * Math.cos(a), center[1] + r * Math.sin(a)];
  });
  let output = polygon;
  for (let i = 0; i < steps && output.length; i++) {
    const [ax, ay] = circle[i];
    const [bx, by] = circle[(i + 1) % steps];
    const inside = ([x, y]) => (bx - ax) * (y - ay) - (by - ay) * (x - ax) >= 0;
    const cross = (p, q) => {
      const [x1, y1] = p;
      const [x2, y2] = q;
      const d = (x1 - x2) * (ay - by) - (y1 - y2) * (ax - bx);
      const t = ((x1 - ax) * (ay - by) - (y1 - ay) * (ax - bx)) / d;
      return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
    };
    const input = output;
    output = [];
    for (let j = 0; j < input.length; j++) {
      const current = input[j];
      const previous = input[(j + input.length - 1) % input.length];
      if (inside(current)) {
        if (!inside(previous)) output.push(cross(previous, current));
        output.push(current);
      } else if (inside(previous)) {
        output.push(cross(previous, current));
      }
    }
  }
  return output;
}
function Voronoi_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Group,
      Path,
      CircleClipPath,
      data,
      x: xProp,
      y: yProp,
      r,
      clip,
      classes = {},
      onclick,
      onpointerenter,
      onpointerdown,
      onpointermove,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    const facetPanel = getFacetPanel();
    const geo = getGeoContext();
    const layerIsometric = getLayerIsometric();
    const view = derived(() => !geo.projection && layerIsometric() ? ctx.layerMatrix() : null);
    const toPlot = derived(() => view() ? invertMatrix(view()) : null);
    const lift = derived(() => view() && ctx.config.z != null ? ctx.isometricLift : null);
    const clipRings = derived(() => {
      if (clip == null || view()) return null;
      const rings = Array.isArray(clip) ? [clip] : geo.projection ? geoPolygons(geo.projection, clip).map((p) => p[0]) : null;
      return rings?.filter((ring) => ring.length > 2) ?? null;
    });
    const xAccessorOverride = derived(() => xProp != null ? accessor(xProp) : void 0);
    const yAccessorOverride = derived(() => yProp != null ? accessor(yProp) : void 0);
    const points = derived(() => (data ?? facetPanel?.().data ?? ctx.flatData).map((d) => {
      const xValue = xAccessorOverride() ? geo.projection ? xAccessorOverride()(d) : ctx.xScale(xAccessorOverride()(d)) : geo.projection ? ctx.x(d) : ctx.xGet(d);
      const yValue = yAccessorOverride() ? geo.projection ? yAccessorOverride()(d) : ctx.yScale(yAccessorOverride()(d)) : geo.projection ? ctx.y(d) : ctx.yGet(d);
      const x = Array.isArray(xValue) ? max$1(xValue) : xValue;
      const y = Array.isArray(yValue) ? max$1(yValue) : yValue;
      let point;
      if (ctx.radial) {
        const radialPoint = pointRadial(x, y);
        point = [
          radialPoint[0] + ctx.width / 2,
          radialPoint[1] + ctx.height / 2
        ];
      } else {
        point = [x, y];
      }
      if (view()) {
        const height = lift() ? ctx.heightOf(d)[1] : 0;
        const seen = applyMatrix(view(), {
          x: point[0] + (lift()?.x ?? 0) * height,
          y: point[1] + (lift()?.y ?? 0) * height
        });
        point = [seen.x, seen.y];
      }
      if (geo.projection && clipRings()) {
        const projected = geo.projection(point);
        if (!projected) return null;
        point = [projected[0], projected[1]];
      }
      point.data = d;
      return point;
    }).filter((point) => point != null));
    const boundWidth = derived(() => Math.max(ctx.width, 0));
    const boundHeight = derived(() => Math.max(ctx.height, 0));
    const disableClip = derived(() => r === 0 || r == null || r === Infinity);
    const voronoi = derived(() => {
      if (clipRings()) {
        if (!clipRings().length) return null;
        const [x0, x1] = extent(clipRings().flat(), (p) => p[0]);
        const [y0, y1] = extent(clipRings().flat(), (p) => p[1]);
        return Delaunay.from(spreadApart(points())).voronoi([x0 - 1, y0 - 1, x1 + 1, y1 + 1]);
      }
      return geo.projection ? null : Delaunay.from(points()).voronoi(
        // On screen, the whole plot area rather than the floor
        view() ? [0, 0, ctx.box.width, ctx.box.height] : [0, 0, boundWidth(), boundHeight()]
      );
    });
    const clippedCells = derived(() => clipRings() ? points().map((_, i) => {
      const cell = voronoi()?.cellPolygon(i);
      return cell ? clipRings().map((ring) => clipToConvex(ring, cell)).filter((ring) => ring.length > 2 && Math.abs(area(ring)) > 1e-6) : [];
    }) : null);
    function plotPolygon(i) {
      let polygon = voronoi()?.cellPolygon(i);
      if (!polygon || !toPlot()) return polygon;
      if (!disableClip()) polygon = clipToCircle(polygon, points()[i], r);
      if (polygon.length < 3) return null;
      return polygon.map(([x, y]) => {
        const p = applyMatrix(toPlot(), { x, y });
        return [p.x, p.y];
      });
    }
    const geoPolygons$1 = derived(() => geo.projection && !clipRings() ? geoVoronoi().polygons(points()) : null);
    function planarCell(data2, index2, point, pieces) {
      const largest = greatest(pieces, (piece) => Math.abs(area(piece))) ?? null;
      return {
        data: data2,
        index: index2,
        point,
        polygon: largest,
        polygons: pieces.map((piece) => [piece]),
        path: pieces.length ? ringsToPath(pieces) : null,
        centroid: largest ? centroid$1(largest) : null,
        area: sum(pieces, (piece) => Math.abs(area(piece)))
      };
    }
    const cells = derived(() => {
      if (!children) return [];
      if (clippedCells()) {
        return points().map((point, index2) => planarCell(point.data, index2, [point[0], point[1]], clippedCells()[index2]));
      }
      if (geo.projection && geoPolygons$1()) {
        const path2 = index(geo.projection);
        return geoPolygons$1().features.map((feature, index2) => {
          const projectedPoint = geo.projection?.(feature.properties.sitecoordinates) ?? null;
          const ring = (feature.geometry?.coordinates?.[0] ?? []).map((coord) => geo.projection?.(coord)).filter((p) => p != null);
          const polygon = ring.length ? ring : null;
          const projectedCentroid = geo.projection?.(centroid(feature)) ?? null;
          return {
            data: feature.properties.site?.data,
            index: index2,
            point: projectedPoint ?? [NaN, NaN],
            polygon,
            polygons: polygon ? [[polygon]] : [],
            path: path2(feature),
            centroid: projectedCentroid && Number.isFinite(projectedCentroid[0]) ? projectedCentroid : null,
            // Spherical area (steradians) — see `VoronoiCell.area`
            area: area$1(feature)
          };
        });
      }
      if (voronoi()) {
        return points().map((point, index2) => {
          const polygon = toPlot() ? plotPolygon(index2) : voronoi().cellPolygon(index2);
          const site = toPlot() ? applyMatrix(toPlot(), { x: point[0], y: point[1] }) : null;
          return planarCell(point.data, index2, site ? [site.x, site.y] : [point[0], point[1]], polygon ? [polygon] : []);
        });
      }
      return [];
    });
    if (Group) {
      $$renderer2.push("<!--[-->");
      Group($$renderer2, spread_props([
        restProps,
        {
          class: clsx("lc-voronoi-g", classes.root, className),
          children: ($$renderer3) => {
            if (clippedCells()) {
              $$renderer3.push(`<!--[0--><!--[-->`);
              const each_array = ensure_array_like(points());
              for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                let point = each_array[i];
                const pieces = clippedCells()[i];
                if (pieces.length) {
                  $$renderer3.push("<!--[0-->");
                  if (CircleClipPath) {
                    $$renderer3.push("<!--[-->");
                    CircleClipPath($$renderer3, {
                      cx: point[0],
                      cy: point[1],
                      r: r ?? 0,
                      disabled: disableClip(),
                      children: ($$renderer4) => {
                        if (Path) {
                          $$renderer4.push("<!--[-->");
                          Path($$renderer4, {
                            pathData: ringsToPath(pieces),
                            class: ["lc-voronoi-path", classes.path],
                            onclick: (e) => onclick?.(e, { data: point.data, point }),
                            onpointerenter: (e) => onpointerenter?.(e, { data: point.data, point }),
                            onpointermove: (e) => onpointermove?.(e, { data: point.data, point }),
                            onpointerdown: (e) => onpointerdown?.(e, { data: point.data, point }),
                            ontouchmove: (e) => {
                              e.preventDefault();
                            }
                          });
                          $$renderer4.push("<!--]-->");
                        } else {
                          $$renderer4.push("<!--[!-->");
                          $$renderer4.push("<!--]-->");
                        }
                      },
                      $$slots: { default: true }
                    });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]-->`);
              }
              $$renderer3.push(`<!--]-->`);
            } else if (geo.projection) {
              $$renderer3.push("<!--[1-->");
              if (geoPolygons$1()) {
                $$renderer3.push(`<!--[0--><!--[-->`);
                const each_array_1 = ensure_array_like(geoPolygons$1().features);
                for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                  let feature = each_array_1[$$index_1];
                  const point = r ? geo.projection?.(feature.properties.sitecoordinates) : null;
                  if (CircleClipPath) {
                    $$renderer3.push("<!--[-->");
                    CircleClipPath($$renderer3, {
                      cx: point?.[0],
                      cy: point?.[1],
                      r: r ?? 0,
                      disabled: point == null || disableClip(),
                      children: ($$renderer4) => {
                        GeoPath($$renderer4, {
                          geojson: feature,
                          class: ["lc-voronoi-geo-path", classes.path],
                          onclick: (e) => onclick?.(e, { data: feature.properties.site.data, feature }),
                          onpointerenter: (e) => onpointerenter?.(e, { data: feature.properties.site.data, feature }),
                          onpointermove: (e) => onpointermove?.(e, { data: feature.properties.site.data, feature }),
                          onpointerdown: (e) => onpointerdown?.(e, { data: feature.properties.site.data, feature }),
                          ontouchmove: (e) => {
                            e.preventDefault();
                          }
                        });
                      },
                      $$slots: { default: true }
                    });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                }
                $$renderer3.push(`<!--]-->`);
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]-->`);
            } else if (voronoi()) {
              $$renderer3.push(`<!--[2--><!--[-->`);
              const each_array_2 = ensure_array_like(points());
              for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
                let point = each_array_2[i];
                const plotted = toPlot() ? plotPolygon(i) : null;
                const pathData = toPlot() ? plotted && `M${plotted.join("L")}Z` : voronoi().renderCell(i);
                if (pathData) {
                  $$renderer3.push("<!--[0-->");
                  if (CircleClipPath) {
                    $$renderer3.push("<!--[-->");
                    CircleClipPath($$renderer3, {
                      cx: point[0],
                      cy: point[1],
                      r: r ?? 0,
                      disabled: disableClip() || !!toPlot(),
                      children: ($$renderer4) => {
                        if (Path) {
                          $$renderer4.push("<!--[-->");
                          Path($$renderer4, {
                            pathData,
                            class: ["lc-voronoi-path", classes.path],
                            onclick: (e) => onclick?.(e, { data: point.data, point }),
                            onpointerenter: (e) => onpointerenter?.(e, { data: point.data, point }),
                            onpointermove: (e) => onpointermove?.(e, { data: point.data, point }),
                            onpointerdown: (e) => onpointerdown?.(e, { data: point.data, point }),
                            ontouchmove: (e) => {
                              e.preventDefault();
                            }
                          });
                          $$renderer4.push("<!--]-->");
                        } else {
                          $$renderer4.push("<!--[!-->");
                          $$renderer4.push("<!--]-->");
                        }
                      },
                      $$slots: { default: true }
                    });
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]-->`);
              }
              $$renderer3.push(`<!--]-->`);
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--> `);
            children?.($$renderer3, { cells: cells() });
            $$renderer3.push(`<!---->`);
          },
          $$slots: { default: true }
        }
      ]));
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
  });
}
function Voronoi_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Voronoi_base($$renderer, spread_props([{ Group: Group_svg, Path: Path_svg, CircleClipPath: CircleClipPath_svg }, props]));
}
function Voronoi_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Voronoi_base($$renderer, spread_props([{ Group: Group_canvas, Path: Path_canvas, CircleClipPath: CircleClipPath_canvas }, props]));
}
function Voronoi($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Voronoi_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Voronoi_canvas($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  Voronoi as default
};
