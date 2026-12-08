import { a as spread_props } from "./root.js";
import { f as getLayerContext } from "./_page.js";
import { P as Points_svg, a as Points_canvas, b as Points_html } from "./Points.html.js";
function Points($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Points_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Points_canvas($$renderer2, spread_props([props]));
    } else if (layerCtx === "html") {
      $$renderer2.push("<!--[2-->");
      Points_html($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  Points as default
};
