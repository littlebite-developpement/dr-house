import { s as sanitize_props, a as spread_props, b as slot, f as escape_html, e as ensure_array_like } from "../../../chunks/root.js";
import { P as Page, S as SheetX } from "../../../chunks/Page.js";
import { R as Row } from "../../../chunks/Row.js";
import "clsx";
import { I as Icon } from "../../../chunks/Icon.js";
function Square_pen($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
      }
    ],
    [
      "path",
      {
        "d": "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "square-pen" },
    $$sanitized_props,
    {
      /**
       * @component @name SquarePen
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgM0g1YTIgMiAwIDAgMC0yIDJ2MTRhMiAyIDAgMCAwIDIgMmgxNGEyIDIgMCAwIDAgMi0ydi03IiAvPgogIDxwYXRoIGQ9Ik0xOC4zNzUgMi42MjVhMSAxIDAgMCAxIDMgM2wtOS4wMTMgOS4wMTRhMiAyIDAgMCAxLS44NTMuNTA1bC0yLjg3My44NGEuNS41IDAgMCAxLS42Mi0uNjJsLjg0LTIuODczYTIgMiAwIDAgMSAuNTA2LS44NTJ6IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/square-pen
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function AcountSheet($$renderer, $$props) {
  let { close } = $$props;
  $$renderer.push(`<div class="space-y-4"><p class="text-base-content/80">Gérez vos informations de compte.</p> <div class="grid grid-cols-2 gap-3"><button class="btn btn-outline btn-sm">Modifier le mot de passe</button> <button class="btn btn-outline btn-sm">Sécurité</button> <button class="btn btn-outline btn-sm">Connexion</button> <button class="btn btn-outline btn-sm">Déconnexion</button></div> <div class="pt-4 border-t border-base-200"><button class="btn btn-primary w-full">Fermer</button></div></div>`);
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const utilisateur = {
      name: "Amadou Diamanka",
      email: "diamankamadou9@gmail.com",
      location: "Bambey, Sénégal",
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
    Page($$renderer2, {
      title: "Profil",
      maxWidth: "md",
      padding: "md",
      bottomNav: true,
      children: ($$renderer3) => {
        $$renderer3.push(`<section class="flex min-h-full flex-col pt-2"><div class="flex items-center justify-between"><h1 class="text-2xl font-bold">Profile</h1> <button type="button" class="btn btn-ghost btn-circle btn-sm" aria-label="Modifier le profil">`);
        Square_pen($$renderer3, { class: "size-6" });
        $$renderer3.push(`<!----></button></div> <header class="mt-2 flex flex-col items-center text-center">`);
        {
          $$renderer3.push(`<!--[-1--><div class="flex size-40 items-center justify-center rounded-full bg-primary text-5xl font-bold text-primary-content shadow-md" aria-hidden="true">${escape_html(initiales)}</div>`);
        }
        $$renderer3.push(`<!--]--> <h1 class="mt-5 text-3xl font-bold text-base-content">${escape_html(utilisateur.name)}</h1> <p class="mt-1 text-base text-base-content/70">${escape_html(utilisateur.email)}</p> <p class="mt-1 text-base text-base-content/70">${escape_html(utilisateur.location)}</p></header> <div class="mt-8 flex min-h-28 items-center justify-center rounded-3xl bg-base-content/30 px-6 py-5 text-center text-lg text-base-100">${escape_html(utilisateur.bio?.trim() ? utilisateur.bio : "Bios")}</div> <nav class="mt-8 flex flex-col gap-4" aria-label="Paramètres du profil"><!--[-->`);
        const each_array = ensure_array_like(menu);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let item = each_array[$$index];
          Row($$renderer3, {
            onclick: () => item.onClick(item.label),
            children: ($$renderer4) => {
              $$renderer4.push(`<span>${escape_html(item.title)}</span>`);
            },
            $$slots: { default: true }
          });
        }
        $$renderer3.push(`<!--]--></nav> `);
        SheetX($$renderer3, {
          open: sideXFlag,
          onClose: closeSheet,
          children: ($$renderer4) => {
            $$renderer4.push(`<!--[-->`);
            const each_array_1 = ensure_array_like(menu);
            for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
              let item = each_array_1[$$index_1];
              if (item.label === sideRoute) {
                $$renderer4.push("<!--[0-->");
                if (item.component) {
                  $$renderer4.push("<!--[-->");
                  item.component($$renderer4, { close: closeSheet });
                  $$renderer4.push("<!--]-->");
                } else {
                  $$renderer4.push("<!--[!-->");
                  $$renderer4.push("<!--]-->");
                }
              } else {
                $$renderer4.push("<!--[-1-->");
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]-->`);
          }
        });
        $$renderer3.push(`<!----></section>`);
      }
    });
  });
}
export {
  _page as default
};
