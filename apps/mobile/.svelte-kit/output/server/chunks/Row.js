import { d as attr_class } from "./root.js";
import { C as Chevron_right } from "./chevron-right.js";
function Row($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children, onclick, className, chevron = true } = $$props;
    $$renderer2.push(`<button type="button"${attr_class(`flex h-16 w-full items-center justify-between bg-base-200 border border-base-300 rounded-3xl px-6 text-left text-lg transition active:scale-[0.98] cursor-pointer ${className}`)}><span>`);
    children($$renderer2);
    $$renderer2.push(`<!----></span> `);
    if (chevron) {
      $$renderer2.push("<!--[0-->");
      Chevron_right($$renderer2, { class: "size-5 opacity-80" });
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></button>`);
  });
}
export {
  Row as R
};
