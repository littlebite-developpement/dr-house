import { d as attr_class, v as clsx, h as attr_style, c as attr, i as stringify, g as derived, f as escape_html } from "./root.js";
import { o as onDestroy } from "./Page.js";
import "@sveltejs/kit/internal";
import "./exports.js";
import "./utils.js";
import "@sveltejs/kit/internal/server";
import "./state.svelte.js";
function Container($$renderer, $$props) {
  let {
    children,
    class: className = "",
    style = "",
    reveal = false,
    delay = 0
  } = $$props;
  $$renderer.push(`<div${attr_class(clsx(className))}${attr_style(style, { "--reveal-delay": `${stringify(delay)}ms` })}${attr("data-reveal", reveal)}>`);
  children($$renderer);
  $$renderer.push(`<!----></div>`);
}
function SheetY($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      open = false,
      title = "",
      children,
      onClose,
      class: className = "",
      closeOnBackdrop = true,
      closeOnEscape = true,
      showDragHandle = true
    } = $$props;
    let dragOffset = 0;
    let sheetHeight = 0;
    const currentHeight = derived(() => sheetHeight + dragOffset);
    const sheetTransition = derived(
      () => "none"
    );
    function handleDragMove(event) {
      return;
    }
    function handleDragEnd(event) {
      return;
    }
    onDestroy(() => {
      window.removeEventListener("pointermove", handleDragMove);
      window.removeEventListener("pointerup", handleDragEnd);
      window.removeEventListener("pointercancel", handleDragEnd);
    });
    if (open) {
      $$renderer2.push(`<!--[0--><div class="fixed inset-x-0 bottom-0 z-50 overflow-hidden" style="top: var(--app-header, 0px)" role="dialog" tabindex="-1"${attr("aria-labelledby", title ? "bottomsheet-title" : void 0)}><button type="button" tabindex="-1" class="absolute inset-0 h-full w-full cursor-default" aria-label="Fermer le panneau"></button> <div class="pointer-events-none absolute inset-0"><div class="pointer-events-auto absolute inset-x-0 bottom-0"${attr_style(`touch-action: pan-y; height: ${stringify(sheetHeight)}px; transform: translateY(calc(100% - ${stringify(currentHeight())}px)); transition: ${sheetTransition()}`)} role="presentation">`);
      Container($$renderer2, {
        class: `flex h-full flex-col overflow-hidden rounded-t-2xl shadow-2xl bg-base-100/25 backdrop-blur-md ${stringify(className)}`,
        reveal: true,
        children: ($$renderer3) => {
          if (showDragHandle) {
            $$renderer3.push(`<!--[0--><div class="flex shrink-0 justify-center pt-2 pb-1" aria-hidden="true"><span class="h-1.5 w-10 rounded-full bg-base-content/25"></span></div>`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          if (title) {
            $$renderer3.push(`<!--[0--><header class="border-b border-base-200 p-4"><div class="flex items-center justify-between"><h2 id="bottomsheet-title" class="text-lg font-semibold text-base-content">${escape_html(title)}</h2> <button class="btn btn-ghost btn-circle btn-sm" aria-label="Fermer"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div></header>`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> <div class="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-6 py-4">`);
          children($$renderer3);
          $$renderer3.push(`<!----></div>`);
        }
      });
      $$renderer2.push(`<!----></div></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  Container as C,
  SheetY as S
};
