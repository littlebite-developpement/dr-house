import { Ht as escape_html, c as ensure_array_like, h as stringify, n as attr_style } from "../../../chunks/server.js";
import { n as RoutineBanner, t as Hello } from "../../../chunks/Hello.js";
import { n as SheetX, t as Page } from "../../../chunks/Page.js";
import { t as SheetY } from "../../../chunks/SheetY.js";
import { t as Row } from "../../../chunks/Row.js";
// src/routes/medical/+page.svelte
function _page($$renderer) {
	const raccourcis = [
		{
			label: "Hôpital",
			bg: "/ads/pub-routine.svg",
			description: "Trouvez les hôpital et services de soins près de chez vous.",
			actions: [
				"Urgences",
				"Gardiennage",
				"Laboratoires",
				"Imagerie"
			]
		},
		{
			label: "Pharmacie",
			bg: "/ads/pub-glycemie.svg",
			description: "Localisez une pharmacie et vérifiez vos ordonnances.",
			actions: [
				"De garde",
				"Ordonnances",
				"Génériques",
				"Substituts"
			]
		},
		{
			label: "Ordonnance",
			bg: "/ads/pub-nutrition.svg",
			description: "Consultez et renouvelez vos ordonnances en ligne.",
			actions: [
				"Nouvelle",
				"Renouvellement",
				"Historique",
				"Documents"
			]
		},
		{
			label: "Médecin",
			bg: "/ads/pub-teleconsultation.svg",
			description: "Prenez rendez-vous ou démarrez une téléconsultation.",
			actions: [
				"Rendez-vous",
				"Téléconsultation",
				"Praticiens",
				"Comptes rendus"
			]
		}
	];
	let sheetxFlag = false;
	let sheetyFlag = false;
	const rubriques = [
		{
			label: "Rappel et consultation",
			id: "rc",
			component: Hello
		},
		{
			label: "Rendez-vous",
			id: "rv",
			component: Hello
		},
		{
			label: "Dossier médical",
			id: "dm",
			component: Hello
		}
	];
	let closeSheetX = () => {
		sheetxFlag = false;
	};
	let openSheetY = (label) => {
		sheetyFlag = true;
	};
	let closeSheetY = () => {
		sheetyFlag = false;
	};
	Page($$renderer, {
		title: "Médical",
		maxWidth: "md",
		padding: "md",
		bottomNav: true,
		fullHeight: true,
		class: "pt-3",
		children: ($$renderer) => {
			RoutineBanner($$renderer, {});
			$$renderer.push(`<!----> <div class="my-4 h-px w-full bg-base-content/10"></div> <section class="flex flex-col gap-5"><div><h2 class="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content/50">Accès rapide</h2> <div class="grid grid-cols-2 gap-3"><!--[-->`);
			const each_array = ensure_array_like(raccourcis);
			for (let index = 0, $$length = each_array.length; index < $$length; index++) {
				let item = each_array[index];
				$$renderer.push(`<button type="button" class="flex h-20 p-0.5 items-center justify-center rounded-2xl overflow-hidden text-base font-medium text-base-content border border-base-content/10 transition active:scale-[0.97]"${attr_style(`background-image: url('${stringify(item.bg)}'); background-size: cover; background-position: center;`)}><span class="bg-base-100/70 rounded-xl w-full h-full flex items-center justify-center text-center">${escape_html(item.label)}</span></button>`);
			}
			$$renderer.push(`<!--]--></div></div> <div><h2 class="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content/50">Mon suivi</h2> <nav class="flex flex-col gap-3" aria-label="Rubriques médicales"><!--[-->`);
			const each_array_1 = ensure_array_like(rubriques);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let item = each_array_1[$$index_1];
				Row($$renderer, {
					chevron: false,
					onclick: () => openSheetY(item.id),
					children: ($$renderer) => {
						$$renderer.push(`<h2>${escape_html(item.label)}</h2>`);
					},
					$$slots: { default: true }
				});
			}
			$$renderer.push(`<!--]--></nav></div></section> `);
			SheetY($$renderer, {
				open: sheetyFlag,
				onClose: () => closeSheetY(),
				children: ($$renderer) => {
					Hello($$renderer, {});
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----> `);
			{
				function header($$renderer) {
					$$renderer.push(`<h1>Horizontal Sheet</h1>`);
				}
				SheetX($$renderer, {
					open: sheetxFlag,
					onClose: () => closeSheetX(),
					header,
					children: ($$renderer) => {
						Hello($$renderer, {});
					},
					$$slots: {
						header: true,
						default: true
					}
				});
			}
			$$renderer.push(`<!---->`);
		},
		$$slots: { default: true }
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map