import { g as derived, y as await_block, e as ensure_array_like, a as spread_props } from "./root.js";
import { g as getChartContext, O as createDimensionGetter, y as isScaleBand, o as accessor, Q as format, x as getPixelValue, S as getTextRect, U as occlude, b as getGeoContext, V as getMarkData, D as extractLayerProps, W as getTextStyle, G as Group_svg, T as Text_svg, r as Group_canvas, t as Text_canvas, X as Group_html, v as Text_html, f as getLayerContext } from "./_page.js";
import { clsx } from "clsx";
import { D as Delaunay, c as centroid, a as area } from "./d3-polygon.js";
import { g as getPointLabelLayout, b as getPointLabelRect, L as Link_svg, a as Link_canvas } from "./Link.canvas.js";
import { P as Points_svg, a as Points_canvas, b as Points_html } from "./Points.html.js";
class LabelsState {
  #getProps = () => ({});
  ctx = getChartContext();
  constructor(getProps) {
    this.#getProps = getProps;
    this.ctx.registerComponent({ name: "Labels", kind: "composite-mark" });
  }
  #getDimensions = derived(() => createDimensionGetter(this.ctx, () => ({ x: this.#getProps().x, y: this.#getProps().y })));
  get getDimensions() {
    return this.#getDimensions();
  }
  set getDimensions($$value) {
    return this.#getDimensions($$value);
  }
  #series = derived(() => {
    const seriesKey = this.#getProps().seriesKey;
    return seriesKey ? this.ctx.series.series.find((s) => s.key === seriesKey) : void 0;
  });
  get series() {
    return this.#series();
  }
  set series($$value) {
    return this.#series($$value);
  }
  #derivedOpacity = derived(() => {
    const opacity = this.#getProps().opacity;
    return opacity ?? (this.series?.key == null || this.ctx.series.visibleSeries.length <= 1 || this.ctx.series.isHighlighted(this.series.key, true) ? 1 : 0.1);
  });
  get derivedOpacity() {
    return this.#derivedOpacity();
  }
  set derivedOpacity($$value) {
    return this.#derivedOpacity($$value);
  }
  getTextProps(point, points, i) {
    const props = this.#getProps();
    const placement = props.placement ?? "outside";
    const offset = props.offset ?? (placement === "center" || placement === "middle" ? 0 : 4);
    const pointValue = isScaleBand(this.ctx.yScale) ? point.xValue : point.yValue;
    const isLowEdge = point.edgeIndex != null ? point.edgeIndex === 0 : pointValue < 0;
    const fillValue = typeof props.fill === "function" ? accessor(props.fill)(point.data) : props.fill;
    const displayValue = props.value ? accessor(props.value)(point.data) : isScaleBand(this.ctx.yScale) ? point.xValue : point.yValue;
    const formattedValue = format(
      displayValue,
      // @ts-expect-error - improve types
      props.format ?? (props.value ? void 0 : isScaleBand(this.ctx.yScale) ? this.ctx.xScale.tickFormat?.() : this.ctx.yScale.tickFormat?.())
    );
    let result;
    if (isScaleBand(this.ctx.yScale)) {
      if (placement === "center") {
        const dims = this.getDimensions(point.data) ?? { x: point.x, y: point.y, width: 0, height: 0 };
        result = {
          value: formattedValue,
          fill: fillValue,
          x: dims.x + dims.width / 2,
          y: dims.y + dims.height / 2,
          textAnchor: "middle",
          verticalAnchor: "middle",
          capHeight: ".6rem"
        };
      } else if (isLowEdge) {
        result = {
          value: formattedValue,
          fill: fillValue,
          x: point.x + (placement === "outside" ? -offset : offset),
          y: point.y,
          textAnchor: placement === "middle" ? "middle" : placement === "outside" ? "end" : "start",
          verticalAnchor: "middle",
          capHeight: ".6rem"
        };
      } else {
        result = {
          value: formattedValue,
          fill: fillValue,
          x: point.x + (placement === "outside" ? offset : -offset),
          y: point.y,
          textAnchor: placement === "middle" ? "middle" : placement === "outside" ? "start" : "end",
          verticalAnchor: "middle",
          capHeight: ".6rem"
        };
      }
    } else {
      if (placement === "center") {
        const dims = this.getDimensions(point.data) ?? { x: point.x, y: point.y, width: 0, height: 0 };
        result = {
          value: formattedValue,
          fill: fillValue,
          x: dims.x + dims.width / 2,
          y: dims.y + dims.height / 2,
          capHeight: ".6rem",
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
      } else if (isLowEdge) {
        result = {
          value: formattedValue,
          fill: fillValue,
          x: point.x,
          y: point.y + (placement === "outside" ? offset : -offset),
          capHeight: ".6rem",
          textAnchor: "middle",
          verticalAnchor: placement === "middle" ? "middle" : placement === "outside" ? "start" : "end"
        };
      } else {
        result = {
          value: formattedValue,
          fill: fillValue,
          x: point.x,
          y: point.y + (placement === "outside" ? -offset : offset),
          capHeight: ".6rem",
          textAnchor: "middle",
          verticalAnchor: placement === "middle" ? "middle" : placement === "outside" ? "end" : "start"
        };
      }
    }
    if (placement === "smart" && points != null && i != null) {
      const getValue = (p) => isScaleBand(this.ctx.yScale) ? p.xValue : p.yValue;
      const curr = getValue(point);
      const prev = i > 0 ? getValue(points[i - 1]) : curr;
      const next = i < points.length - 1 ? getValue(points[i + 1]) : curr;
      const xPrevTight = Math.abs(prev - curr) < offset;
      const xNextTight = Math.abs(curr - next) < offset;
      const isPeak = prev <= curr && curr >= next || xPrevTight && xNextTight;
      const isTrough = prev >= curr && curr <= next || xPrevTight && xNextTight;
      const isRising = !isPeak && !isTrough && prev < curr;
      const isFalling = !isPeak && !isTrough && prev >= curr;
      const markOffset = (point.r ?? 0) + offset;
      return {
        ...result,
        x: point.x,
        y: point.y,
        dx: isRising ? xPrevTight ? markOffset : -markOffset : isFalling ? xNextTight ? -markOffset : markOffset : 0,
        dy: isPeak ? -markOffset : isTrough ? markOffset : 0,
        textAnchor: isRising ? xPrevTight ? "start" : "end" : isFalling ? xNextTight ? "end" : "start" : "middle",
        verticalAnchor: isPeak ? "end" : isTrough ? "start" : "middle"
      };
    }
    return result;
  }
  /**
   * `layout="voronoi"`: orient each label towards the open space of its Voronoi cell.
   * With `links`, move the label out to the cell centroid and draw a leader back to the
   * point (using AnnotationPoint's `smart` geometry). When `occlude` is set, drop labels
   * that would overlap a roomier-cell label. Returns per-point `{ textProps, link, visible }`,
   * index-aligned to `points`.
   */
  getVoronoiLabels(points) {
    const props = this.#getProps();
    const offset = props.offset ?? 4;
    const fontSize = getPixelValue(props.fontSize ?? 12);
    const links = props.links != null && props.links !== false;
    const maxMove = this.ctx.width * 0.2;
    const orient = [
      { textAnchor: "start", dx: offset, dy: 0 },
      { textAnchor: "middle", dx: 0, dy: offset + fontSize / 2 },
      { textAnchor: "end", dx: -offset, dy: 0 },
      { textAnchor: "middle", dx: 0, dy: -(offset + fontSize / 2) }
    ];
    const voronoi = Delaunay.from(points, (p) => p.x, (p) => p.y).voronoi([0, 0, this.ctx.width, this.ctx.height]);
    const candidates = points.map((point, i) => {
      const polygon = voronoi.cellPolygon(i);
      const centroid$1 = polygon ? centroid(polygon) : [point.x, point.y];
      const area$1 = polygon ? Math.abs(area(polygon)) : 0;
      const displayValue = props.value ? accessor(props.value)(point.data) : isScaleBand(this.ctx.yScale) ? point.xValue : point.yValue;
      const text = String(format(displayValue, props.format));
      const fill = typeof props.fill === "function" ? accessor(props.fill)(point.data) : props.fill;
      if (links) {
        const dist = Math.hypot(centroid$1[0] - point.x, centroid$1[1] - point.y);
        const move = polygon != null && dist > 1e-6 && dist <= maxMove;
        const opts = {
          x: point.x,
          y: point.y,
          labelPlacement: "smart",
          labelX: move ? centroid$1[0] : point.x,
          labelY: move ? centroid$1[1] : point.y,
          fontSize,
          link: move
        };
        const layout = getPointLabelLayout(opts);
        return {
          point,
          i,
          area: area$1,
          textProps: {
            value: text,
            fill,
            x: layout.text.x,
            y: layout.text.y,
            textAnchor: layout.text.textAnchor,
            verticalAnchor: layout.text.verticalAnchor
          },
          box: getPointLabelRect(text, opts),
          link: move ? {
            x1: point.x,
            y1: point.y,
            x2: layout.anchor.x,
            y2: layout.anchor.y
          } : null
        };
      }
      const angle = (Math.round(Math.atan2(centroid$1[1] - point.y, centroid$1[0] - point.x) / Math.PI * 2) + 4) % 4;
      const o = orient[angle];
      return {
        point,
        i,
        area: area$1,
        textProps: {
          value: text,
          fill,
          x: point.x,
          y: point.y,
          dx: o.dx,
          dy: o.dy,
          textAnchor: o.textAnchor,
          verticalAnchor: "middle"
        },
        box: getTextRect(text, point.x, point.y, { dx: o.dx, dy: o.dy, textAnchor: o.textAnchor, fontSize }),
        link: null
      };
    });
    const occludeOn = props.occlude != null && props.occlude !== false;
    const padding = typeof props.occlude === "object" ? props.occlude.padding ?? 2 : 2;
    const visible = occludeOn ? new Set(occlude(candidates, (c) => c.box, { priority: (c) => c.area, padding }).map((c) => c.i)) : null;
    return candidates.map((c) => ({
      textProps: c.textProps,
      link: c.link,
      visible: visible == null || visible.has(c.i)
    }));
  }
}
function Labels_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Text,
      Group,
      Points,
      Link,
      data,
      value,
      x,
      y,
      seriesKey,
      placement = "outside",
      layout,
      occlude: occlude2,
      links,
      offset = placement === "center" || placement === "middle" ? 0 : 4,
      format: format2,
      key = (_, i) => i,
      children: childrenProp,
      class: className,
      fill,
      opacity,
      z,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const linkProps = derived(() => typeof links === "object" ? links : {});
    const geo = getGeoContext();
    const markData = getMarkData();
    const shapeLabelPositions = /* @__PURE__ */ new Map();
    function labelHeight(point) {
      if (z == null && c.ctx.config.z == null) return void 0;
      return c.ctx.heightOf(point.data, z)[1];
    }
    const c = new LabelsState(() => ({
      data,
      value,
      x,
      y,
      seriesKey,
      placement,
      layout,
      occlude: occlude2,
      links,
      offset,
      format: format2,
      fill,
      opacity,
      fontSize: restProps.fontSize
    }));
    const fontSizeVar = derived(() => restProps.fontSize != null ? `--labels-font-size: ${getPixelValue(restProps.fontSize)}px` : void 0);
    const shapeTextStyle = derived(() => {
      if (layout !== "shape") return void 0;
      c.ctx.containerWidth;
      return getTextStyle(c.ctx.containerRef, clsx("lc-text", "lc-labels-text", typeof className === "string" ? className : void 0), void 0, fontSizeVar());
    });
    if (Group) {
      $$renderer2.push("<!--[-->");
      Group($$renderer2, {
        class: "lc-labels-g",
        opacity: c.derivedOpacity,
        style: fontSizeVar(),
        children: ($$renderer3) => {
          if (layout === "shape") {
            $$renderer3.push("<!--[0-->");
            await_block($$renderer3, import("./Labels.shape.js"), () => {
            }, ({ getShapeLabels }) => {
              const shapeLabels = getShapeLabels({
                ctx: c.ctx,
                projection: geo.projection,
                markData,
                data,
                seriesKey,
                value,
                format: format2,
                fill,
                fontSize: getPixelValue(restProps.fontSize ?? 12),
                style: shapeTextStyle(),
                previous: shapeLabelPositions
              });
              $$renderer3.push(`<!--[-->`);
              const each_array = ensure_array_like(shapeLabels);
              for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                let label = each_array[i];
                if (Number.isFinite(label.x) && (label.fits || !occlude2)) {
                  $$renderer3.push("<!--[0-->");
                  const baseProps = {
                    value: label.value,
                    fill: label.fill,
                    x: label.x,
                    y: label.y,
                    textAnchor: "middle",
                    verticalAnchor: "middle",
                    opacity: label.seriesKey != null && !c.ctx.series.isHighlighted(label.seriesKey, true) ? 0.1 : void 0
                  };
                  const textProps = extractLayerProps(baseProps, "lc-labels-text");
                  if (childrenProp) {
                    $$renderer3.push("<!--[0-->");
                    const point = {
                      x: label.x,
                      y: label.y,
                      r: 0,
                      xValue: void 0,
                      yValue: void 0,
                      data: label.data
                    };
                    childrenProp($$renderer3, { data: point, textProps });
                    $$renderer3.push(`<!---->`);
                  } else {
                    $$renderer3.push("<!--[-1-->");
                    if (Text) {
                      $$renderer3.push("<!--[-->");
                      Text($$renderer3, spread_props([
                        { "data-layout": "shape" },
                        textProps,
                        restProps,
                        extractLayerProps(baseProps, "lc-labels-text", className ?? "")
                      ]));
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
              }
              $$renderer3.push(`<!--]-->`);
            });
            $$renderer3.push(`<!--]-->`);
          } else {
            $$renderer3.push("<!--[-1-->");
            {
              let children = function($$renderer4, { points }) {
                if (layout === "voronoi") {
                  $$renderer4.push("<!--[0-->");
                  const voronoiLabels = c.getVoronoiLabels(points);
                  $$renderer4.push(`<!--[-->`);
                  const each_array_1 = ensure_array_like(points);
                  for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
                    let point = each_array_1[i];
                    const item = voronoiLabels[i];
                    if (item.visible) {
                      $$renderer4.push("<!--[0-->");
                      const textProps = extractLayerProps(item.textProps, "lc-labels-text");
                      if (childrenProp) {
                        $$renderer4.push("<!--[0-->");
                        childrenProp($$renderer4, { data: point, textProps, link: item.link });
                        $$renderer4.push(`<!---->`);
                      } else {
                        $$renderer4.push("<!--[-1-->");
                        if (item.link && Link) {
                          $$renderer4.push("<!--[0-->");
                          if (Link) {
                            $$renderer4.push("<!--[-->");
                            Link($$renderer4, spread_props([
                              {
                                x1: item.link.x1,
                                y1: item.link.y1,
                                x2: item.link.x2,
                                y2: item.link.y2,
                                type: "straight"
                              },
                              linkProps(),
                              {
                                class: clsx("lc-labels-link", typeof linkProps().class === "string" ? linkProps().class : void 0)
                              }
                            ]));
                            $$renderer4.push("<!--]-->");
                          } else {
                            $$renderer4.push("<!--[!-->");
                            $$renderer4.push("<!--]-->");
                          }
                        } else {
                          $$renderer4.push("<!--[-1-->");
                        }
                        $$renderer4.push(`<!--]--> `);
                        if (Text) {
                          $$renderer4.push("<!--[-->");
                          Text($$renderer4, spread_props([
                            textProps,
                            restProps,
                            { z: labelHeight(point) },
                            extractLayerProps(item.textProps, "lc-labels-text", className ?? "")
                          ]));
                          $$renderer4.push("<!--]-->");
                        } else {
                          $$renderer4.push("<!--[!-->");
                          $$renderer4.push("<!--]-->");
                        }
                      }
                      $$renderer4.push(`<!--]-->`);
                    } else {
                      $$renderer4.push("<!--[-1-->");
                    }
                    $$renderer4.push(`<!--]-->`);
                  }
                  $$renderer4.push(`<!--]-->`);
                } else {
                  $$renderer4.push(`<!--[-1--><!--[-->`);
                  const each_array_2 = ensure_array_like(points);
                  for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
                    let point = each_array_2[i];
                    const baseProps = c.getTextProps(point, points, i);
                    const textProps = extractLayerProps(baseProps, "lc-labels-text");
                    if (childrenProp) {
                      $$renderer4.push("<!--[0-->");
                      childrenProp($$renderer4, { data: point, textProps });
                      $$renderer4.push(`<!---->`);
                    } else {
                      $$renderer4.push("<!--[-1-->");
                      if (Text) {
                        $$renderer4.push("<!--[-->");
                        Text($$renderer4, spread_props([
                          { "data-placement": placement },
                          textProps,
                          restProps,
                          { z: labelHeight(point) },
                          extractLayerProps(baseProps, "lc-labels-text", className ?? "")
                        ]));
                        $$renderer4.push("<!--]-->");
                      } else {
                        $$renderer4.push("<!--[!-->");
                        $$renderer4.push("<!--]-->");
                      }
                    }
                    $$renderer4.push(`<!--]-->`);
                  }
                  $$renderer4.push(`<!--]-->`);
                }
                $$renderer4.push(`<!--]-->`);
              };
              if (Points) {
                $$renderer3.push("<!--[-->");
                Points($$renderer3, { data, x, y, seriesKey, children, $$slots: { default: true } });
                $$renderer3.push("<!--]-->");
              } else {
                $$renderer3.push("<!--[!-->");
                $$renderer3.push("<!--]-->");
              }
            }
          }
          $$renderer3.push(`<!--]-->`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
  });
}
function Labels_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Labels_base($$renderer, spread_props([{ Text: Text_svg, Group: Group_svg, Points: Points_svg, Link: Link_svg }, props]));
}
function Labels_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Labels_base($$renderer, spread_props([{ Text: Text_canvas, Group: Group_canvas, Points: Points_canvas, Link: Link_canvas }, props]));
}
function Labels_html($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Labels_base($$renderer, spread_props([{ Text: Text_html, Group: Group_html, Points: Points_html }, props]));
}
function Labels($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Labels_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Labels_canvas($$renderer2, spread_props([props]));
    } else if (layerCtx === "html") {
      $$renderer2.push("<!--[2-->");
      Labels_html($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  Labels as default
};
