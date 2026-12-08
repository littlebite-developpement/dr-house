import "clsx";
import { s as sanitize_props, a as spread_props, b as slot, e as ensure_array_like, d as attr_class, f as escape_html, c as attr, h as attr_style, g as derived, i as stringify } from "../../../chunks/root.js";
import { c as chatStore, S as Send_horizontal } from "../../../chunks/chat.svelte.js";
import { S as SheetX, P as Page } from "../../../chunks/Page.js";
import { I as Icon } from "../../../chunks/Icon.js";
import { P as Plus } from "../../../chunks/plus.js";
import { M as Message_circle } from "../../../chunks/message-circle.js";
function Bot($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M12 8V4H8" }],
    [
      "rect",
      { "width": "16", "height": "12", "x": "4", "y": "8", "rx": "2" }
    ],
    ["path", { "d": "M2 14h2" }],
    ["path", { "d": "M20 14h2" }],
    ["path", { "d": "M15 13v2" }],
    ["path", { "d": "M9 13v2" }]
  ];
  Icon($$renderer, spread_props([
    { name: "bot" },
    $$sanitized_props,
    {
      /**
       * @component @name Bot
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgOFY0SDgiIC8+CiAgPHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIiB4PSI0IiB5PSI4IiByeD0iMiIgLz4KICA8cGF0aCBkPSJNMiAxNGgyIiAvPgogIDxwYXRoIGQ9Ik0yMCAxNGgyIiAvPgogIDxwYXRoIGQ9Ik0xNSAxM3YyIiAvPgogIDxwYXRoIGQ9Ik05IDEzdjIiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/bot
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
function Stethoscope($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M11 2v2" }],
    ["path", { "d": "M5 2v2" }],
    [
      "path",
      {
        "d": "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"
      }
    ],
    ["path", { "d": "M8 15a6 6 0 0 0 12 0v-3" }],
    ["circle", { "cx": "20", "cy": "10", "r": "2" }]
  ];
  Icon($$renderer, spread_props([
    { name: "stethoscope" },
    $$sanitized_props,
    {
      /**
       * @component @name Stethoscope
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTEgMnYyIiAvPgogIDxwYXRoIGQ9Ik01IDJ2MiIgLz4KICA8cGF0aCBkPSJNNSAzSDRhMiAyIDAgMCAwLTIgMnY0YTYgNiAwIDAgMCAxMiAwVjVhMiAyIDAgMCAwLTItMmgtMSIgLz4KICA8cGF0aCBkPSJNOCAxNWE2IDYgMCAwIDAgMTIgMHYtMyIgLz4KICA8Y2lyY2xlIGN4PSIyMCIgY3k9IjEwIiByPSIyIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/stethoscope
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
function Chat($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const { slugId, inSheet = false } = $$props;
    const currentDiscussion = derived(() => chatStore.discussions.find((d) => d.id === slugId));
    const initiale = derived(() => currentDiscussion()?.sender.trim().charAt(0).toUpperCase() ?? "");
    let newMessageText = "";
    let decalageHaut = 0;
    function heure(date) {
      return new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(date);
    }
    if (currentDiscussion() !== void 0) {
      $$renderer2.push("<!--[0-->");
      if (inSheet) {
        $$renderer2.push(`<!--[0--><div class="flex flex-col h-full max-w-md mx-auto svelte-1pfxeqb"><div class="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 svelte-1pfxeqb"><!--[-->`);
        const each_array = ensure_array_like(currentDiscussion().messages);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let msg = each_array[$$index];
          const moi = msg.userId === chatStore.moiId;
          $$renderer2.push(`<div${attr_class(`chat ${moi ? "chat-end" : "chat-start"}`, "svelte-1pfxeqb")}>`);
          if (!moi) {
            $$renderer2.push(`<!--[0--><div class="chat-image avatar avatar-placeholder svelte-1pfxeqb"><div class="size-8 rounded-full bg-base-content/30 text-base-100 svelte-1pfxeqb"><span class="text-xs svelte-1pfxeqb">${escape_html(initiale())}</span></div></div>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <div${attr_class(`chat-bubble text-sm ${moi ? "chat-bubble-primary shadow-md" : "shadow-sm"}`, "svelte-1pfxeqb")}>${escape_html(msg.message)}</div> <div class="chat-footer mt-1 text-xs opacity-50 svelte-1pfxeqb">${escape_html(heure(msg.createdAt))}</div></div>`);
        }
        $$renderer2.push(`<!--]--></div> <div class="border-t border-base-content/10 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 svelte-1pfxeqb"><form class="flex items-center gap-2 svelte-1pfxeqb"><input type="text" placeholder="Votre message..." class="input input-bordered flex-1 rounded-full svelte-1pfxeqb"${attr("value", newMessageText)} autocomplete="off"/> <button type="submit" class="btn btn-primary btn-circle svelte-1pfxeqb" aria-label="Envoyer"${attr("disabled", !newMessageText.trim(), true)}>`);
        Send_horizontal($$renderer2, { class: "size-5" });
        $$renderer2.push(`<!----></button></form></div></div>`);
      } else {
        $$renderer2.push(`<!--[-1--><div class="fixed touch-none inset-x-0 top-0 mx-auto flex h-dvh max-w-md flex-col overflow-hidden svelte-1pfxeqb"${attr_style("", {
          height: void 0,
          top: `${stringify(decalageHaut)}px`
        })}><header class="flex items-center gap-3 border-b border-base-content/10 px-3 pb-2 py-15 svelte-1pfxeqb">`);
        if (currentDiscussion().avatar) {
          $$renderer2.push(`<!--[0--><img${attr("src", currentDiscussion().avatar)}${attr("alt", currentDiscussion().sender)} class="size-10 rounded-full object-cover svelte-1pfxeqb"/>`);
        } else {
          $$renderer2.push(`<!--[-1--><div class="flex size-10 items-center justify-center rounded-full bg-base-content/30 font-semibold text-base-100 svelte-1pfxeqb" aria-hidden="true">${escape_html(initiale())}</div>`);
        }
        $$renderer2.push(`<!--]--> <h1 class="truncate text-base font-bold text-base-content svelte-1pfxeqb">${escape_html(currentDiscussion().sender)}</h1></header> <div class="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 svelte-1pfxeqb"><!--[-->`);
        const each_array_1 = ensure_array_like(currentDiscussion().messages);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let msg = each_array_1[$$index_1];
          const moi = msg.userId === chatStore.moiId;
          $$renderer2.push(`<div${attr_class(`chat ${moi ? "chat-end" : "chat-start"}`, "svelte-1pfxeqb")}>`);
          if (!moi) {
            $$renderer2.push(`<!--[0--><div class="chat-image avatar avatar-placeholder svelte-1pfxeqb"><div class="size-8 rounded-full bg-base-content/30 text-base-100 svelte-1pfxeqb"><span class="text-xs svelte-1pfxeqb">${escape_html(initiale())}</span></div></div>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <div${attr_class(`chat-bubble text-sm ${moi ? "chat-bubble-primary shadow-md" : "shadow-sm"}`, "svelte-1pfxeqb")}>${escape_html(msg.message)}</div> <div class="chat-footer mt-1 text-xs opacity-50 svelte-1pfxeqb">${escape_html(heure(msg.createdAt))}</div></div>`);
        }
        $$renderer2.push(`<!--]--></div> <div class="border-t border-base-content/10 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 svelte-1pfxeqb"><form class="flex items-center gap-2 svelte-1pfxeqb"><input type="text" placeholder="Votre message..." class="input input-bordered flex-1 rounded-full svelte-1pfxeqb"${attr("value", newMessageText)} autocomplete="off"/> <button type="submit" class="btn btn-primary btn-circle svelte-1pfxeqb" aria-label="Envoyer"${attr("disabled", !newMessageText.trim(), true)}>`);
        Send_horizontal($$renderer2, { class: "size-5" });
        $$renderer2.push(`<!----></button></form></div></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="flex h-full flex-col items-center justify-center gap-2 svelte-1pfxeqb"><p class="text-base-content svelte-1pfxeqb">Discussion introuvable.</p> <a href="/messages" class="btn btn-link btn-sm svelte-1pfxeqb">Retour à la liste</a></div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Discussion($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let slugId = "";
    let chatFlag = false;
    const affichees = derived(() => chatStore.triees);
    const currentDiscussion = derived(() => chatStore.discussions.find((d) => d.id === slugId));
    function horodatage(date) {
      const memeJour = date.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
      return memeJour ? new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(date) : new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "2-digit" }).format(date);
    }
    const closeChat = () => {
      chatFlag = false;
    };
    $$renderer2.push(`<div class="mx-auto flex min-h-full w-full max-w-md flex-col px-0 pb-28 pt-3"><div class="mb-2 flex gap-2"><button type="button"${attr_class(`btn btn-sm rounded-full ${"btn-primary"}`)}>Toutes</button> <button type="button"${attr_class(`btn btn-sm rounded-full ${"btn-ghost bg-base-200"}`)}>Non lues `);
    if (chatStore.nonLusTotal > 0) {
      $$renderer2.push(`<!--[0--><span${attr_class(`badge badge-sm ${"badge-primary"}`)}>${escape_html(chatStore.nonLusTotal)}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></button></div> `);
    if (affichees().length === 0) {
      $$renderer2.push(`<!--[0--><div class="flex flex-1 flex-col items-center justify-center py-24 text-center"><p class="text-sm text-base-content/50">Aucune discussion trouvée.</p></div>`);
    } else {
      $$renderer2.push(`<!--[-1--><ul class="divide-y divide-base-content/10"><!--[-->`);
      const each_array = ensure_array_like(affichees());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let d = each_array[$$index];
        const dernier = d.messages.at(-1);
        $$renderer2.push(`<li><button type="button" class="flex w-full items-center gap-3 px-1 py-3 text-left transition active:bg-base-content/5">`);
        if (d.avatar) {
          $$renderer2.push(`<!--[0--><img${attr("src", d.avatar)}${attr("alt", d.sender)} class="size-12 shrink-0 rounded-full object-cover"/>`);
        } else {
          $$renderer2.push(`<!--[-1--><div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-base-content/30 text-base font-semibold text-base-100" aria-hidden="true">${escape_html(d.sender.trim().charAt(0).toUpperCase())}</div>`);
        }
        $$renderer2.push(`<!--]--> <div class="min-w-0 flex-1"><div class="flex items-center justify-between gap-2"><p class="truncate text-sm font-semibold text-base-content">${escape_html(d.sender)}</p> `);
        if (dernier) {
          $$renderer2.push(`<!--[0--><span class="shrink-0 text-xs text-base-content/50">${escape_html(horodatage(dernier.createdAt))}</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div> <div class="mt-0.5 flex items-center justify-between gap-2"><p${attr_class(`truncate text-sm ${d.unreadCount > 0 ? "font-semibold text-base-content" : "text-base-content/60"}`)}>${escape_html(dernier?.message ?? "Aucun message")}</p> `);
        if (d.unreadCount > 0) {
          $$renderer2.push(`<!--[0--><span class="badge badge-primary badge-sm shrink-0 font-bold">${escape_html(d.unreadCount)}</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div></div></button></li>`);
      }
      $$renderer2.push(`<!--]--></ul>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="fixed bottom-28 right-5 z-40 flex flex-col items-center gap-3"><button type="button" class="flex size-11 items-center justify-center rounded-full bg-base-100 text-warning shadow-md transition active:scale-95" aria-label="Assistant IA">`);
    Bot($$renderer2, { class: "size-5" });
    $$renderer2.push(`<!----></button> <button type="button" class="flex size-11 items-center justify-center rounded-full bg-base-100 text-primary shadow-md transition active:scale-95" aria-label="Médecin">`);
    Stethoscope($$renderer2, { class: "size-5" });
    $$renderer2.push(`<!----></button> <button type="button" class="btn btn-primary btn-circle size-14 shadow-lg" aria-label="Nouvelle discussion">`);
    Plus($$renderer2, { class: "size-7" });
    $$renderer2.push(`<!----></button></div> `);
    {
      let header = function($$renderer3) {
        $$renderer3.push(`<div class="flex items-center justify-items-end gap-3"><span class="text-lg font-semibold">${escape_html(currentDiscussion()?.sender)}</span> `);
        if (currentDiscussion()?.avatar) {
          $$renderer3.push(`<!--[0--><img${attr("src", currentDiscussion().avatar)}${attr("alt", currentDiscussion().sender)} class="size-10 shrink-0 rounded-full object-cover"/>`);
        } else {
          $$renderer3.push(`<!--[-1--><div class="flex size-10 shrink-0 items-center justify-center rounded-full bg-base-content/30 text-base font-semibold text-base-100" aria-hidden="true">${escape_html(currentDiscussion()?.sender?.trim().charAt(0).toUpperCase())}</div>`);
        }
        $$renderer3.push(`<!--]--></div>`);
      };
      SheetX($$renderer2, {
        open: chatFlag,
        onClose: closeChat,
        header,
        children: ($$renderer3) => {
          Chat($$renderer3, { slugId, inSheet: true });
        }
      });
    }
    $$renderer2.push(`<!---->`);
  });
}
function _page($$renderer) {
  Page($$renderer, {
    children: ($$renderer2) => {
      $$renderer2.push(`<div class="mx-auto grid size-16 place-items-center rounded-full bg-primary/20 text-primary">`);
      Message_circle($$renderer2, { size: 28, strokeWidth: 1.75 });
      $$renderer2.push(`<!----></div> <h1 class="mt-4 text-2xl font-bold tracking-tight">Messages</h1> `);
      Discussion($$renderer2);
      $$renderer2.push(`<!---->`);
    }
  });
}
export {
  _page as default
};
