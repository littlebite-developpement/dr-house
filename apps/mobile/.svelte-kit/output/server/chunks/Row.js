import { d as attr_class, v as clsx$1 } from "./root.js";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { C as Chevron_right } from "./chevron-right.js";
const cn = (...inputs) => twMerge(clsx(inputs));
function Row($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      children,
      onclick,
      className,
      chevron = true,
      $$slots,
      $$events,
      ...props
    } = $$props;
    $$renderer2.push(`<button type="button"${attr_class(clsx$1(cn(`flex h-16 w-full items-center justify-between bg-base-200 border border-base-300 rounded-3xl px-6 text-left text-lg transition active:scale-[0.98] cursor-pointer ${className}`)))}>`);
    children($$renderer2);
    $$renderer2.push(`<!----> `);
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
  Row as R,
  cn as c
};
