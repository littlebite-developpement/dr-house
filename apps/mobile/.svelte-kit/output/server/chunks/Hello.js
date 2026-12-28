import { Mt as attr, a as bind_props, c as ensure_array_like, h as stringify, n as attr_style, o as derived, t as attr_class } from "./server.js";
// src/lib/components/RoutineBanner.svelte
function RoutineBanner($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const DEFAULT_SLIDES = [
			{
				id: "glycemie",
				src: "/ads/pub-glycemie.svg",
				alt: "Suivez votre glycémie"
			},
			{
				id: "nutrition",
				src: "/ads/pub-nutrition.svg",
				alt: "Mangez équilibré"
			},
			{
				id: "activite",
				src: "/ads/pub-activite.svg",
				alt: "Bougez chaque jour"
			},
			{
				id: "teleconsultation",
				src: "/ads/pub-teleconsultation.svg",
				alt: "Téléconsultation avec un médecin"
			},
			{
				id: "routine",
				src: "/ads/pub-routine.svg",
				alt: "Votre routine santé"
			}
		];
		let { slides = DEFAULT_SLIDES, index = 0 } = $$props;
		let drag = {
			active: false,
			axis: null,
			startX: 0,
			startY: 0,
			dx: 0
		};
		const dragging = derived(() => drag.active && drag.axis === "x");
		const shift = derived(() => `translate3d(calc(${-index * 100}% + ${dragging() ? drag.dx : 0}px), 0, 0)`);
		$$renderer.push(`<section aria-label="Annonces"><div class="mb-3 flex justify-center gap-2"><!--[-->`);
		const each_array = ensure_array_like(slides);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			each_array[i];
			$$renderer.push(`<button type="button"${attr_class(`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? "bg-primary" : "bg-base-content/20"}`)}${attr("aria-label", `Aller à l’annonce ${stringify(i + 1)}`)}${attr("aria-current", i === index ? "true" : void 0)}></button>`);
		}
		$$renderer.push(`<!--]--></div> <div${attr_class("carousel overflow-hidden rounded-[28px] svelte-18ytqe2", void 0, { "dragging": dragging() })} role="group" aria-roledescription="carrousel"><div${attr_class("track svelte-18ytqe2", void 0, { "dragging": dragging() })}${attr_style("", { transform: shift() })}><!--[-->`);
		const each_array_1 = ensure_array_like(slides);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let slide = each_array_1[$$index_1];
			$$renderer.push(`<img${attr("src", slide.src)}${attr("alt", slide.alt)} class="aspect-780/380 w-full shrink-0 object-cover svelte-18ytqe2" draggable="false"/>`);
		}
		$$renderer.push(`<!--]--></div></div></section>`);
		bind_props($$props, { index });
	});
}
// src/lib/components/sheets/Hello.svelte
function Hello($$renderer) {
	$$renderer.push(`<div>hello Sheet</div>`);
}
export { RoutineBanner as n, Hello as t };

//# sourceMappingURL=Hello.js.map