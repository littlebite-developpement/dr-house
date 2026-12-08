import { u as attributes, v as clsx, d as attr_class, h as attr_style, f as escape_html, w as bind_props, a as spread_props, e as ensure_array_like, g as derived } from "./root.js";
import { Q as format, E as asAny, g as getChartContext, ai as Tooltip, aj as TooltipItem, ak as TooltipList, s as sum, al as isSinglePointMode, o as accessor, am as chartDataArray, an as isEqualValue } from "./_page.js";
import { clsx as clsx$1 } from "clsx";
function TooltipHeader($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      colorRef: colorRefProp = void 0,
      value,
      format: format$1,
      color,
      classes = { root: "", color: "" },
      props = { root: {}, color: {} },
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(clsx$1("lc-tooltip-header", classes.root, props.root?.class, className)),
        ...restProps
      },
      "svelte-qvhfbk"
    )}>`);
    if (color) {
      $$renderer2.push(`<!--[0--><div${attr_class(clsx(clsx$1("lc-tooltip-header-color", classes.color)), "svelte-qvhfbk")}${attr_style("", { "--color": color })}></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (children) {
      $$renderer2.push("<!--[0-->");
      children?.($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push(`<!--[-1-->${escape_html(format$1 ? format(value, asAny(format$1)) : value)}`);
    }
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, { ref: refProp, colorRef: colorRefProp });
  });
}
function TooltipSeparator($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(clsx$1("lc-tooltip-separator", className)),
        ...restProps
      },
      "svelte-1nja9vs"
    )}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref: refProp });
  });
}
function DefaultTooltip($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const Tooltip$1 = { Root: Tooltip, Header: TooltipHeader, List: TooltipList, Item: TooltipItem, Separator: TooltipSeparator };
    let { tooltipProps, canHaveTotal = false } = $$props;
    const context = getChartContext();
    const visibleSeries = derived(() => context.tooltip.series.filter((s) => s.visible));
    function bandData(data) {
      if (context.facetBand) {
        return context.facet.panels.find((panel) => panel.has(data))?.data ?? [data];
      }
      const banded = context.props.x1 != null ? context.x : context.props.y1 != null ? context.y : context.cKey(data) != null ? context.valueAxis === "y" ? context.x : context.y : null;
      if (!banded) return [data];
      const value = banded(data);
      const source = context.facet.enabled ? context.facet.panels.find((panel) => panel.has(data))?.data ?? chartDataArray(context.data) : chartDataArray(context.data);
      return source.filter((d) => isEqualValue(banded(d), value));
    }
    function seriesFor(data) {
      const d = bandData(data);
      if (d.length > 1 && context.series.isDefaultSeries) {
        const value = context.valueAxis === "y" ? context.y : context.x;
        const subBand = context.facetBand ? context.valueAxis === "y" ? context.x : context.y : context.props.x1 != null ? context.x1 : context.props.y1 != null ? context.y1 : context.c;
        return d.map((row, i) => ({
          // The sub-band alone doesn't identify a row when `c` names layers stacked within it —
          // `x1="basket"` with `c="fruit"` puts several fruit in each basket.  Only the `{#each}`
          // key; what's shown comes from `label` / `value` / `color`.
          key: [subBand(row), context.cKey(row) ?? i].join("\0"),
          // The rows are sub-bands rather than series — hovering one highlights the `c` category
          // it carries, when the legend names those, and nothing otherwise
          seriesKey: context.cKey(row) ?? null,
          // The category when `c` names one — it's what the colour and the legend already say, and
          // what the equivalent `series` chart lists.  The sub-band otherwise.
          label: context.cKey(row) ?? subBand(row),
          value: value(row),
          color: context.cChannel ? context.cGet(row) : void 0
        }));
      }
      const series = d.length === 1 && data === context.tooltip.data ? visibleSeries() : visibleSeries().map((s) => {
        const config = s.config;
        const valueAcc = accessor(config?.value ?? (config?.data ? context.props.y ?? context.props.x : config?.key));
        const match = d.find((row) => valueAcc(row) != null);
        return { ...s, value: match != null ? valueAcc(match) : void 0 };
      });
      return series.filter((s) => s.value != null).map((s) => ({
        key: s.key,
        seriesKey: s.key,
        label: s.label,
        value: s.value,
        color: s.color
      }));
    }
    const singlePointMode = derived(() => isSinglePointMode(context.tooltip.mode));
    const activeSeries = derived(() => singlePointMode() ? context.tooltip.series.find((s) => s.key === context.tooltip.data?.seriesKey) ?? context.tooltip.series[0] : null);
    function headerLabelFor(data) {
      if (!data) return void 0;
      if (context.facetBand) {
        return context.facet.tooltipLabel(data);
      }
      return context.valueAxis === "y" ? context.x(data) : context.y(data);
    }
    function facetLabelFor(data) {
      if (!data || context.facetBand || !context.facet.enabled) return void 0;
      return context.facet.tooltipLabel(data);
    }
    function facetHeaderLabelFor(data) {
      const facetLabel = facetLabelFor(data);
      return facetLabel != null ? `${facetLabel} · ${format(headerLabelFor(data), tooltipProps?.header?.format)}` : void 0;
    }
    function isSeriesItemHighlighted(seriesKey) {
      return seriesKey ? context.series.isHighlighted(seriesKey, true) : void 0;
    }
    function activeKey(data) {
      return context.cKey(data) ?? activeSeries()?.key ?? null;
    }
    {
      let children = function($$renderer3, { data }) {
        if (singlePointMode()) {
          $$renderer3.push("<!--[0-->");
          if (activeSeries() && activeSeries().key !== "default") {
            $$renderer3.push("<!--[0-->");
            if (Tooltip$1.Header) {
              $$renderer3.push("<!--[-->");
              Tooltip$1.Header($$renderer3, spread_props([
                {
                  value: activeSeries().label ?? activeSeries().key,
                  color: activeSeries().color
                },
                tooltipProps?.header
              ]));
              $$renderer3.push("<!--]-->");
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push("<!--]-->");
            }
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          if (Tooltip$1.List) {
            $$renderer3.push("<!--[-->");
            Tooltip$1.List($$renderer3, spread_props([
              tooltipProps?.list,
              {
                children: ($$renderer4) => {
                  if (Tooltip$1.Item) {
                    $$renderer4.push("<!--[-->");
                    Tooltip$1.Item($$renderer4, spread_props([
                      {
                        label: typeof context.config.x === "string" ? context.config.x : "x",
                        value: context.x(data),
                        "data-highlighted": isSeriesItemHighlighted(activeKey(data)),
                        format,
                        onpointerenter: () => context.series.highlightKey = activeKey(data),
                        onpointerleave: () => context.series.highlightKey = null
                      },
                      tooltipProps?.item
                    ]));
                    $$renderer4.push("<!--]-->");
                  } else {
                    $$renderer4.push("<!--[!-->");
                    $$renderer4.push("<!--]-->");
                  }
                  $$renderer4.push(` `);
                  if (Tooltip$1.Item) {
                    $$renderer4.push("<!--[-->");
                    Tooltip$1.Item($$renderer4, spread_props([
                      {
                        label: typeof context.config.y === "string" ? context.config.y : "y",
                        value: context.y(data),
                        "data-highlighted": isSeriesItemHighlighted(activeKey(data)),
                        format,
                        onpointerenter: () => context.series.highlightKey = activeKey(data),
                        onpointerleave: () => context.series.highlightKey = null
                      },
                      tooltipProps?.item
                    ]));
                    $$renderer4.push("<!--]-->");
                  } else {
                    $$renderer4.push("<!--[!-->");
                    $$renderer4.push("<!--]-->");
                  }
                  $$renderer4.push(` `);
                  if (context.config.r) {
                    $$renderer4.push("<!--[0-->");
                    if (Tooltip$1.Item) {
                      $$renderer4.push("<!--[-->");
                      Tooltip$1.Item($$renderer4, spread_props([
                        {
                          label: typeof context.config.r === "string" ? context.config.r : "r",
                          value: context.r(data),
                          "data-highlighted": isSeriesItemHighlighted(activeKey(data)),
                          format,
                          onpointerenter: () => context.series.highlightKey = activeKey(data),
                          onpointerleave: () => context.series.highlightKey = null
                        },
                        tooltipProps?.item
                      ]));
                      $$renderer4.push("<!--]-->");
                    } else {
                      $$renderer4.push("<!--[!-->");
                      $$renderer4.push("<!--]-->");
                    }
                  } else {
                    $$renderer4.push("<!--[-1-->");
                  }
                  $$renderer4.push(`<!--]-->`);
                },
                $$slots: { default: true }
              }
            ]));
            $$renderer3.push("<!--]-->");
          } else {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push("<!--]-->");
          }
        } else {
          $$renderer3.push("<!--[-1-->");
          const facetHeaderLabel = facetHeaderLabelFor(data);
          if (facetHeaderLabel != null) {
            $$renderer3.push("<!--[0-->");
            if (Tooltip$1.Header) {
              $$renderer3.push("<!--[-->");
              Tooltip$1.Header($$renderer3, spread_props([
                tooltipProps?.header,
                { value: facetHeaderLabel, format: void 0 }
              ]));
              $$renderer3.push("<!--]-->");
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push("<!--]-->");
            }
          } else {
            $$renderer3.push("<!--[-1-->");
            if (Tooltip$1.Header) {
              $$renderer3.push("<!--[-->");
              Tooltip$1.Header($$renderer3, spread_props([
                { value: headerLabelFor(data), format },
                tooltipProps?.header
              ]));
              $$renderer3.push("<!--]-->");
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push("<!--]-->");
            }
          }
          $$renderer3.push(`<!--]--> `);
          if (Tooltip$1.List) {
            $$renderer3.push("<!--[-->");
            Tooltip$1.List($$renderer3, spread_props([
              tooltipProps?.list,
              {
                children: ($$renderer4) => {
                  $$renderer4.push(`<!--[-->`);
                  const each_array = ensure_array_like(seriesFor(data));
                  for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                    let s = each_array[i];
                    if (Tooltip$1.Item) {
                      $$renderer4.push("<!--[-->");
                      Tooltip$1.Item($$renderer4, spread_props([
                        {
                          seriesKey: s.seriesKey ?? void 0,
                          label: s.label,
                          value: s.value,
                          color: s.color,
                          format,
                          valueAlign: "right"
                        },
                        tooltipProps?.item
                      ]));
                      $$renderer4.push("<!--]-->");
                    } else {
                      $$renderer4.push("<!--[!-->");
                      $$renderer4.push("<!--]-->");
                    }
                  }
                  $$renderer4.push(`<!--]--> `);
                  if (canHaveTotal && seriesFor(data).length > 1 && !tooltipProps?.hideTotal) {
                    $$renderer4.push("<!--[0-->");
                    if (Tooltip$1.Separator) {
                      $$renderer4.push("<!--[-->");
                      Tooltip$1.Separator($$renderer4, spread_props([tooltipProps?.separator, { children: void 0 }]));
                      $$renderer4.push("<!--]-->");
                    } else {
                      $$renderer4.push("<!--[!-->");
                      $$renderer4.push("<!--]-->");
                    }
                    $$renderer4.push(` `);
                    if (Tooltip$1.Item) {
                      $$renderer4.push("<!--[-->");
                      Tooltip$1.Item($$renderer4, spread_props([
                        {
                          label: "total",
                          value: sum(seriesFor(data), (s) => s.value ?? 0),
                          format: "integer",
                          valueAlign: "right"
                        },
                        tooltipProps?.item
                      ]));
                      $$renderer4.push("<!--]-->");
                    } else {
                      $$renderer4.push("<!--[!-->");
                      $$renderer4.push("<!--]-->");
                    }
                  } else {
                    $$renderer4.push("<!--[-1-->");
                  }
                  $$renderer4.push(`<!--]-->`);
                },
                $$slots: { default: true }
              }
            ]));
            $$renderer3.push("<!--]-->");
          } else {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push("<!--]-->");
          }
        }
        $$renderer3.push(`<!--]-->`);
      };
      if (Tooltip$1.Root) {
        $$renderer2.push("<!--[-->");
        Tooltip$1.Root($$renderer2, spread_props([
          { context },
          tooltipProps?.root,
          { children, $$slots: { default: true } }
        ]));
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    }
  });
}
export {
  DefaultTooltip as default
};
