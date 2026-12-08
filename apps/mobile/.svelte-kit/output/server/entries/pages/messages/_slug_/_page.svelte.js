import { s as sanitize_props, a as spread_props, b as slot, h as attr_style, c as attr, f as escape_html, e as ensure_array_like, d as attr_class, g as derived, i as stringify } from "../../../../chunks/root.js";
import { p as page } from "../../../../chunks/index.js";
import { c as chatStore, S as Send_horizontal } from "../../../../chunks/chat.svelte.js";
import { I as Icon } from "../../../../chunks/Icon.js";
function Arrow_left($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "m12 19-7-7 7-7" }],
    ["path", { "d": "M19 12H5" }]
  ];
  Icon($$renderer, spread_props([
    { name: "arrow-left" },
    $$sanitized_props,
    {
      /**
       * @component @name ArrowLeft
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTIgMTktNy03IDctNyIgLz4KICA8cGF0aCBkPSJNMTkgMTJINSIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/arrow-left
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
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const slugId = derived(() => page.params.slug ?? "");
    const currentDiscussion = derived(() => chatStore.discussions.find((d) => d.id === slugId()));
    const initiale = derived(() => currentDiscussion()?.sender.trim().charAt(0).toUpperCase() ?? "");
    let newMessageText = "";
    let decalageHaut = 0;
    function heure(date) {
      return new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(date);
    }
    if (currentDiscussion()) {
      $$renderer2.push(`<!--[0--><div class="fixed inset-x-0 top-0 z-50 mx-auto flex h-dvh max-w-md flex-col overflow-hidden bg-base-100"${attr_style("", {
        height: void 0,
        top: `${stringify(decalageHaut)}px`
      })}><header class="flex items-center gap-3 border-b border-base-content/10 px-3 pb-2 py-15"><a href="/messages" class="btn btn-ghost btn-circle btn-sm" aria-label="Retour">`);
      Arrow_left($$renderer2, { class: "size-6" });
      $$renderer2.push(`<!----></a> `);
      if (currentDiscussion().avatar) {
        $$renderer2.push(`<!--[0--><img${attr("src", currentDiscussion().avatar)}${attr("alt", currentDiscussion().sender)} class="size-10 rounded-full object-cover"/>`);
      } else {
        $$renderer2.push(`<!--[-1--><div class="flex size-10 items-center justify-center rounded-full bg-base-content/30 font-semibold text-base-100" aria-hidden="true">${escape_html(initiale())}</div>`);
      }
      $$renderer2.push(`<!--]--> <h1 class="truncate text-base font-bold text-base-content">${escape_html(currentDiscussion().sender)}</h1></header> <div class="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4"><!--[-->`);
      const each_array = ensure_array_like(currentDiscussion().messages);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let msg = each_array[$$index];
        const moi = msg.userId === chatStore.moiId;
        $$renderer2.push(`<div${attr_class(`chat ${moi ? "chat-end" : "chat-start"}`)}>`);
        if (!moi) {
          $$renderer2.push(`<!--[0--><div class="chat-image avatar avatar-placeholder"><div class="size-8 rounded-full bg-base-content/30 text-base-100"><span class="text-xs">${escape_html(initiale())}</span></div></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <div${attr_class(`chat-bubble text-sm ${moi ? "chat-bubble-primary shadow-md" : "shadow-sm"}`)}>${escape_html(msg.message)}</div> <div class="chat-footer mt-1 text-xs opacity-50">${escape_html(heure(msg.createdAt))}</div></div>`);
      }
      $$renderer2.push(`<!--]--></div> <div class="border-t border-base-content/10 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3"><form class="flex items-center gap-2"><input type="text" placeholder="Votre message..." class="input input-bordered flex-1 rounded-full"${attr("value", newMessageText)} autocomplete="off"/> <button type="submit" class="btn btn-primary btn-circle" aria-label="Envoyer"${attr("disabled", !newMessageText.trim(), true)}>`);
      Send_horizontal($$renderer2, { class: "size-5" });
      $$renderer2.push(`<!----></button></form></div></div>`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="flex h-full flex-col items-center justify-center gap-2"><p class="text-base-content">Discussion introuvable.</p> <a href="/messages" class="btn btn-link btn-sm">Retour à la liste</a></div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  _page as default
};
