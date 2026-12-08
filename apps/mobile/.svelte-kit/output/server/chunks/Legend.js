import { u as attributes, w as bind_props, v as clsx, d as attr_class, f as escape_html, c as attr, i as stringify, e as ensure_array_like, h as attr_style, g as derived } from "./root.js";
import { D as extractLayerProps, g as getChartContext, Q as format, a9 as resolveMaybeFn, aa as quantize, ab as value, ac as round, ad as range, ae as quantile, af as linear, ag as band, ah as min, m as max, E as asAny } from "./_page.js";
import { clsx as clsx$1 } from "clsx";
function ColorRamp($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      interpolator,
      steps = 10,
      height = "20px",
      width = "100%",
      ref: refProp = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let href = "";
    $$renderer2.push(`<image${attributes(
      {
        href,
        preserveAspectRatio: "none",
        height,
        width,
        ...extractLayerProps(restProps, "lc-color-ramp")
      },
      void 0,
      void 0,
      void 0,
      3
    )}></image>`);
    bind_props($$props, { ref: refProp });
  });
}
function Legend($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      scale: scaleProp,
      title = "",
      width = 320,
      height = 10,
      ticks = width / 64,
      tickFormat: tickFormatProp,
      tickValues: tickValuesProp,
      tickFontSize = 10,
      tickLength: tickLengthProp = 4,
      placement,
      orientation = "horizontal",
      onclick: onclickProp,
      onpointerenter: onpointerenterProp,
      onpointerleave: onpointerleaveProp,
      variant: variantProp,
      selected: selectedProp,
      value: valueProp,
      classes = {},
      ref: refProp = void 0,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    const hasSeriesWithColors = derived(() => {
      if (!ctx.series) return false;
      const allSeries = ctx.series.series ?? [];
      if (ctx.cGroups) return false;
      return allSeries.length > 0 && !ctx.series.isDefaultSeries && allSeries.some((s) => s.color);
    });
    const scale = derived(() => hasSeriesWithColors() ? null : scaleProp ?? ctx.cScale);
    const seriesItems = derived(() => {
      if (!hasSeriesWithColors() || !ctx.series) return null;
      const allSeries = ctx.series.series ?? [];
      if (allSeries.length === 0) return null;
      return allSeries.filter((s) => s && s.key).map((s) => {
        let label = s.label ?? s.key;
        if (typeof label !== "string") {
          label = String(s.key);
        }
        return { key: s.key, label, color: s.color ?? "currentColor" };
      });
    });
    const scaleConfig = derived(() => {
      if (!scale()) {
        return {
          xScale: void 0,
          interpolator: void 0,
          swatches: void 0,
          tickLabelOffset: 0,
          tickLine: true,
          tickLength: tickLengthProp,
          tickFormat: tickFormatProp,
          tickValues: tickValuesProp
        };
      } else if (scale().interpolate) {
        const n = Math.min(scale().domain().length, scale().range().length);
        const xScale = scale().copy().rangeRound?.(quantize(value(0, width), n));
        const interpolator = scale().copy().domain(quantize(value(0, 1), n));
        const _tickFormat = tickFormatProp ?? xScale?.tickFormat?.();
        return {
          xScale,
          interpolator,
          tickFormat: _tickFormat,
          tickLabelOffset: 0,
          tickLine: true,
          tickValues: tickValuesProp,
          tickLength: tickLengthProp,
          swatches: void 0
        };
      } else if (scale().interpolator) {
        const xScale = Object.assign(scale().copy().interpolator(round(0, width)), {
          range() {
            return [0, width];
          }
        });
        const interpolator = scale().interpolator();
        let tickValues = tickValuesProp;
        if (!xScale.ticks) {
          if (tickValues === void 0) {
            const n = Math.round(ticks + 1);
            tickValues = range(n).map((i) => quantile(scale().domain(), i / (n - 1)));
          }
        }
        const tickFormat = tickFormatProp ?? xScale.tickFormat?.();
        return {
          interpolator,
          tickValues,
          tickFormat,
          swatches: void 0,
          tickLabelOffset: 0,
          tickLine: true,
          tickLength: tickLengthProp,
          xScale
        };
      } else if (scale().invertExtent) {
        const thresholds = scale().thresholds ? scale().thresholds() : (
          // scaleQuantize
          scale().quantiles ? scale().quantiles() : (
            // scaleQuantile
            scale().domain()
          )
        );
        const xScale = linear().domain([-1, scale().range().length - 1]).rangeRound([0, width]);
        const swatches = scale().range().map((d, i) => {
          return {
            x: xScale(i - 1),
            y: 0,
            width: xScale(i) - xScale(i - 1),
            height,
            fill: d
          };
        });
        const tickValues = range(thresholds.length);
        const tickFormat = (i) => {
          const value2 = thresholds[i];
          return tickFormatProp ? format(value2, tickFormatProp) : value2;
        };
        return {
          xScale,
          swatches,
          tickValues,
          tickFormat,
          tickLabelOffset: 0,
          tickLine: true,
          tickLength: tickLengthProp,
          interpolator: void 0,
          thresholds
        };
      } else {
        const xScale = band().domain(scale().domain()).rangeRound([0, width]);
        const swatches = scale().domain().map((d) => {
          return {
            x: xScale(d),
            y: 0,
            width: Math.max(0, xScale.bandwidth() - 1),
            height,
            fill: scale()(d)
          };
        });
        const tickValues = scale().domain();
        const tickLabelOffset = xScale.bandwidth() / 2;
        const tickLine = false;
        const tickLength = 0;
        return {
          xScale,
          tickFormat: tickFormatProp,
          tickLabelOffset,
          tickLine,
          tickLength,
          tickValues,
          swatches,
          interpolator: void 0
        };
      }
    });
    const isOrdinalScale = derived(() => !!scale() && !scale().interpolate && !scale().interpolator && !scale().invertExtent);
    const variant = derived(() => variantProp ?? (seriesItems() || isOrdinalScale() ? "swatches" : "ramp"));
    const selected = derived(() => selectedProp ?? ctx.series?.selectedKeys?.current ?? []);
    const indicatorX = derived(() => {
      if (variant() !== "ramp" || !scale()) return null;
      let value2 = valueProp;
      if (value2 == null) {
        const data = ctx.tooltip?.data;
        if (data == null) return null;
        value2 = ctx.c?.(data);
      }
      if (value2 == null) return null;
      if (scale().invertExtent) {
        const i = scale().range().indexOf(scale()(value2));
        if (i < 0) return null;
        const x0 = scaleConfig().xScale?.(i - 1);
        const x1 = scaleConfig().xScale?.(i);
        if (typeof x0 !== "number" || typeof x1 !== "number") return null;
        return (x0 + x1) / 2;
      }
      const x = scaleConfig().xScale?.(value2);
      if (typeof x !== "number" || !Number.isFinite(x)) return null;
      return x + scaleConfig().tickLabelOffset;
    });
    function keyedItem(key, label, color) {
      return {
        value: key,
        label,
        color,
        onclick: (e) => ctx.series?.selectedKeys?.toggle?.(key),
        onpointerenter: (e) => {
          ctx.series.highlightKey = key;
        },
        onpointerleave: (e) => {
          ctx.series.highlightKey = null;
        },
        selected: selected().length === 0 || selected().includes(key)
      };
    }
    const swatchItems = derived(() => {
      if (seriesItems()) {
        return seriesItems().map((series) => keyedItem(series.key, series.label, series.color));
      } else if (scale() && scaleConfig().thresholds) {
        const bucketed = scale();
        const thresholds = scaleConfig().thresholds;
        const domain = bucketed.domain();
        const bounded = !!(bucketed.thresholds || bucketed.quantiles);
        const fmt = (v) => tickFormatProp ? format(v, asAny(tickFormatProp)) : v;
        const colors = bucketed.range();
        return colors.map((color, i) => {
          const lo = i > 0 ? thresholds[i - 1] : bounded ? min(domain) : void 0;
          const hi = i < colors.length - 1 ? thresholds[i] : bounded ? max(domain) : void 0;
          const label = lo == null ? `< ${fmt(hi)}` : hi == null ? `≥ ${fmt(lo)}` : `${fmt(lo)}–${fmt(hi)}`;
          return keyedItem(String(i), label, color);
        });
      } else {
        const tickValues = scaleConfig().tickValues ?? scaleConfig().xScale?.ticks?.(ticks) ?? [];
        return tickValues.map((tick) => ({
          value: tick,
          label: tickFormatProp ? format(tick, asAny(tickFormatProp)) : tick,
          color: scale()?.(tick) ?? "",
          onclick: (e) => ctx.series?.selectedKeys?.toggle?.(tick),
          onpointerenter: (e) => {
            ctx.series.highlightKey = tick;
          },
          onpointerleave: (e) => {
            ctx.series.highlightKey = null;
          },
          selected: selected().length === 0 || selected().includes(tick)
        }));
      }
    });
    $$renderer2.push(`<div${attributes(
      {
        ...restProps,
        "data-placement": placement,
        class: clsx(clsx$1("lc-legend-container", className, classes.root))
      },
      "svelte-lqeqkh"
    )}><div${attr_class(clsx(clsx$1("lc-legend-title", classes.title)), "svelte-lqeqkh")}>${escape_html(title)}</div> `);
    if (children) {
      $$renderer2.push("<!--[0-->");
      children($$renderer2, {
        values: scaleConfig().tickValues ?? scaleConfig().xScale?.ticks?.(ticks) ?? [],
        scale: scale(),
        seriesItems: seriesItems()
      });
      $$renderer2.push(`<!---->`);
    } else if (variant() === "ramp") {
      $$renderer2.push("<!--[1-->");
      const indicatorSize = 6;
      const tickLabelY = height + tickLengthProp + tickFontSize;
      const thresholdTicks = scaleConfig().thresholds ? scaleConfig().tickValues : void 0;
      const svgHeight = tickLabelY;
      $$renderer2.push(`<svg${attr("width", width)}${attr("height", svgHeight)}${attr("viewBox", `0 0 ${stringify(width)} ${stringify(svgHeight)}`)}${attr_class(clsx(clsx$1("lc-legend-ramp-svg")), "svelte-lqeqkh")}><g class="lc-legend-ramp-g">`);
      if (scaleConfig().interpolator) {
        $$renderer2.push("<!--[0-->");
        ColorRamp($$renderer2, {
          width,
          height,
          interpolator: scaleConfig().interpolator,
          class: "lc-legend-color-ramp"
        });
      } else if (scaleConfig().swatches) {
        $$renderer2.push(`<!--[1--><!--[-->`);
        const each_array = ensure_array_like(scaleConfig().swatches);
        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
          let swatch = each_array[i];
          $$renderer2.push(`<rect${attributes({ ...extractLayerProps(swatch, "lc-legend-ramp-swatch") }, "svelte-lqeqkh", void 0, void 0, 3)}></rect>`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></g><g class="lc-legend-tick-group"><!--[-->`);
      const each_array_1 = ensure_array_like(tickValuesProp ?? thresholdTicks ?? scaleConfig().xScale?.ticks?.(ticks) ?? []);
      for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
        let tick = each_array_1[i];
        $$renderer2.push(`<text text-anchor="middle"${attr("x", scaleConfig().xScale?.(tick) + scaleConfig().tickLabelOffset)}${attr("y", tickLabelY)}${attr_class(clsx(clsx$1("lc-legend-tick-text", classes.label)), "svelte-lqeqkh")}${attr_style("", { "font-size": tickFontSize })}>${escape_html(thresholdTicks && !tickValuesProp && typeof scaleConfig().tickFormat === "function" ? scaleConfig().tickFormat(tick) : tickFormatProp ? format(tick, asAny(tickFormatProp)) : tick)}</text>`);
        if (scaleConfig().tickLine) {
          $$renderer2.push(`<!--[0--><line${attr("x1", scaleConfig().xScale?.(tick))}${attr("y1", 0)}${attr("x2", scaleConfig().xScale?.(tick))}${attr("y2", height + tickLengthProp)}${attr_class(clsx(clsx$1("lc-legend-tick-line", classes.tick)), "svelte-lqeqkh")}></line>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></g>`);
      if (indicatorX() != null) {
        $$renderer2.push(`<!--[0--><path${attr("d", `M${stringify(indicatorX() - 4)},${stringify(height + indicatorSize + 1)} L${stringify(indicatorX() + 4)},${stringify(height + indicatorSize + 1)} L${stringify(indicatorX())},${stringify(height)} Z`)}${attr_class(clsx(clsx$1("lc-legend-indicator")), "svelte-lqeqkh")}></path>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></svg>`);
    } else if (variant() === "swatches") {
      $$renderer2.push(`<!--[2--><div${attr_class(clsx(clsx$1("lc-legend-swatch-group", classes.items)), "svelte-lqeqkh")}${attr("data-orientation", orientation)}><!--[-->`);
      const each_array_2 = ensure_array_like(swatchItems());
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let item = each_array_2[$$index_2];
        $$renderer2.push(`<button type="button"${attr_class(clsx(clsx$1("lc-legend-swatch-button", resolveMaybeFn(classes?.item, item))), "svelte-lqeqkh")}${attr_style("", {
          opacity: selected().length === 0 || selected().includes(item.value) ? 1 : 0.3
        })}><div${attr_class(clsx(clsx$1("lc-legend-swatch", classes.swatch)), "svelte-lqeqkh")}${attr_style("", { "background-color": item.color })}></div> <div${attr_class(clsx(clsx$1("lc-legend-swatch-label", classes.label)), "svelte-lqeqkh")}>${escape_html(item.label)}</div></button>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, { ref: refProp });
  });
}
export {
  Legend as default
};
