import { e as ensure_array_like, h as attr_style, i as stringify, f as escape_html } from "../../../chunks/root.js";
import { R as RoutineBanner, H as Hello } from "../../../chunks/Hello.js";
import { P as Page, S as SheetX } from "../../../chunks/Page.js";
import { S as SheetY } from "../../../chunks/SheetY.js";
import { R as Row } from "../../../chunks/Row.js";
function _page($$renderer) {
  const raccourcis = [
    {
      label: "Hôpital",
      bg: "/ads/pub-routine.svg",
      description: "Trouvez les hôpital et services de soins près de chez vous.",
      actions: ["Urgences", "Gardiennage", "Laboratoires", "Imagerie"]
    },
    {
      label: "Pharmacie",
      bg: "/ads/pub-glycemie.svg",
      description: "Localisez une pharmacie et vérifiez vos ordonnances.",
      actions: ["De garde", "Ordonnances", "Génériques", "Substituts"]
    },
    {
      label: "Ordonnance",
      bg: "/ads/pub-nutrition.svg",
      description: "Consultez et renouvelez vos ordonnances en ligne.",
      actions: ["Nouvelle", "Renouvellement", "Historique", "Documents"]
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
    { label: "Rappel et consultation", id: "rc", component: Hello },
    { label: "Rendez-vous", id: "rv", component: Hello },
    { label: "Dossier médical", id: "dm", component: Hello }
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
    children: ($$renderer2) => {
      RoutineBanner($$renderer2, {});
      $$renderer2.push(`<!----> <div class="my-4 h-px w-full bg-base-content/10"></div> <section class="flex flex-col gap-5"><div><h2 class="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content/50">Accès rapide</h2> <div class="grid grid-cols-2 gap-3"><!--[-->`);
      const each_array = ensure_array_like(raccourcis);
      for (let index = 0, $$length = each_array.length; index < $$length; index++) {
        let item = each_array[index];
        $$renderer2.push(`<button type="button" class="flex h-20 p-0.5 items-center justify-center rounded-2xl overflow-hidden text-base font-medium text-base-content border border-base-content/10 transition active:scale-[0.97]"${attr_style(`background-image: url('${stringify(item.bg)}'); background-size: cover; background-position: center;`)}><span class="bg-base-100/70 rounded-xl w-full h-full flex items-center justify-center text-center">${escape_html(item.label)}</span></button>`);
      }
      $$renderer2.push(`<!--]--></div></div> <div><h2 class="mb-2 text-xs font-semibold uppercase tracking-wide text-base-content/50">Mon suivi</h2> <nav class="flex flex-col gap-3" aria-label="Rubriques médicales"><!--[-->`);
      const each_array_1 = ensure_array_like(rubriques);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let item = each_array_1[$$index_1];
        Row($$renderer2, {
          chevron: false,
          onclick: () => openSheetY(item.id),
          children: ($$renderer3) => {
            $$renderer3.push(`<h2>${escape_html(item.label)}</h2>`);
          },
          $$slots: { default: true }
        });
      }
      $$renderer2.push(`<!--]--></nav></div></section> `);
      SheetY($$renderer2, {
        open: sheetyFlag,
        onClose: () => closeSheetY(),
        children: ($$renderer3) => {
          Hello($$renderer3);
        }
      });
      $$renderer2.push(`<!----> `);
      {
        let header = function($$renderer3) {
          $$renderer3.push(`<h1>Horizontal Sheet</h1>`);
        };
        SheetX($$renderer2, {
          open: sheetxFlag,
          onClose: () => closeSheetX(),
          header,
          children: ($$renderer3) => {
            Hello($$renderer3);
          }
        });
      }
      $$renderer2.push(`<!---->`);
    }
  });
}
export {
  _page as default
};
