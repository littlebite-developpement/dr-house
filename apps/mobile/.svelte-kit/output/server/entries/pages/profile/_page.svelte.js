import { Ht as escape_html, Mt as attr, c as ensure_array_like } from "../../../chunks/server.js";
import { n as SheetX, t as Page } from "../../../chunks/Page.js";
import { t as Row } from "../../../chunks/Row.js";
import "../../../chunks/ActivityChart.js";
// src/lib/components/sheets/AcountSheet.svelte
function AcountSheet($$renderer, $$props) {
	let { close } = $$props;
	$$renderer.push(`<div class="space-y-4"><p class="text-base-content/80">Gérez vos informations de compte.</p> <div class="grid grid-cols-2 gap-3"><button class="btn btn-outline btn-sm">Modifier le mot de passe</button> <button class="btn btn-outline btn-sm">Sécurité</button> <button class="btn btn-outline btn-sm">Connexion</button> <button class="btn btn-outline btn-sm">Déconnexion</button></div> <div class="pt-4 border-t border-base-200"><button class="btn btn-primary w-full">Fermer</button></div></div>`);
}
// src/routes/profile/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const utilisateur = {
			name: "Amadou Diamanka",
			email: "diamankamadou9@gmail.com",
			location: "Bambey, Sénégal",
			image: "",
			bio: ""
		};
		const initiales = utilisateur.name.split(" ").filter(Boolean).slice(0, 2).map((mot) => mot[0]?.toUpperCase()).join("");
		let sideXFlag = false;
		let sideRoute = "";
		function openSheet(label) {
			sideRoute = label;
			sideXFlag = true;
		}
		function closeSheet() {
			sideRoute = "";
			sideXFlag = false;
		}
		const menu = [
			{
				label: "compte",
				title: "Compte",
				onClick: openSheet,
				component: AcountSheet
			},
			{
				label: "infos",
				title: "Information personnelle",
				onClick: openSheet,
				component: AcountSheet
			},
			{
				label: "setting",
				title: "Paramètre de l'application",
				onClick: openSheet,
				component: AcountSheet
			},
			{
				label: "usage",
				title: "Conditions d'utilisateur",
				onClick: openSheet,
				component: AcountSheet
			}
		];
		Page($$renderer, {
			title: "Profil",
			maxWidth: "md",
			padding: "md",
			bottomNav: true,
			children: ($$renderer) => {
				$$renderer.push(`<section class="flex min-h-full flex-col pt-2 gap-8"><header class="mt-2 flex flex-col gap-4 items-center text-center">`);
				if (utilisateur.image) $$renderer.push(`<!--[0--><img${attr("src", utilisateur.image)}${attr("alt", `Photo de ${utilisateur.name}`)} class="size-40 rounded-full object-cover shadow-md ring-2 ring-base-100"/>`);
				else $$renderer.push(`<!--[-1--><div class="flex size-40 items-center justify-center rounded-full bg-primary text-5xl font-bold text-primary-content shadow-md" aria-hidden="true">${escape_html(initiales)}</div>`);
				$$renderer.push(`<!--]--> <div><h1 class="text-3xl font-bold text-base-content">${escape_html(utilisateur.name)}</h1> <p class="text-base text-base-content/70">${escape_html(utilisateur.email)}</p> <p class="text-base text-base-content/70">${escape_html(utilisateur.location)}</p></div></header> <nav class="flex flex-col gap-4" aria-label="Paramètres du profil"><!--[-->`);
				const each_array = ensure_array_like(menu);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let item = each_array[$$index];
					Row($$renderer, {
						onclick: () => item.onClick(item.label),
						children: ($$renderer) => {
							$$renderer.push(`<span>${escape_html(item.title)}</span>`);
						},
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!--]--></nav> `);
				SheetX($$renderer, {
					open: sideXFlag,
					onClose: closeSheet,
					children: ($$renderer) => {
						$$renderer.push(`<!--[-->`);
						const each_array_1 = ensure_array_like(menu);
						for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
							let item = each_array_1[$$index_1];
							if (item.label === sideRoute) {
								$$renderer.push("<!--[0-->");
								if (item.component) {
									$$renderer.push("<!--[-->");
									item.component($$renderer, { close: closeSheet });
									$$renderer.push("<!--]-->");
								} else {
									$$renderer.push("<!--[!-->");
									$$renderer.push("<!--]-->");
								}
							} else $$renderer.push("<!--[-1-->");
							$$renderer.push(`<!--]-->`);
						}
						$$renderer.push(`<!--]-->`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></section>`);
			},
			$$slots: { default: true }
		});
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map