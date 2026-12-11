import { Nt as clsx, t as attr_class } from "./server.js";
import { t as Chevron_right } from "./chevron-right.js";
import { r as cn } from "./Page.js";
// src/lib/components/Row.svelte
function Row($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { children, onclick, className, chevron = true, $$slots, $$events, ...props } = $$props;
		$$renderer.push(`<button type="button"${attr_class(clsx(cn(`flex h-16 w-full items-center justify-between bg-base-200 border border-base-300 rounded-3xl px-6 text-left text-lg transition active:scale-[0.98] cursor-pointer ${className}`)))}>`);
		children($$renderer);
		$$renderer.push(`<!----> `);
		if (chevron) {
			$$renderer.push("<!--[0-->");
			Chevron_right($$renderer, { class: "size-5 opacity-80" });
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></button>`);
	});
}
export { Row as t };

//# sourceMappingURL=Row.js.map