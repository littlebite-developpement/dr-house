import { D as ssr_context, s as sanitize_props, a as spread_props, b as slot, h as attr_style, i as stringify, d as attr_class, g as derived, f as escape_html } from "./root.js";
import "@sveltejs/kit/internal";
import "./exports.js";
import "./utils.js";
import "@sveltejs/kit/internal/server";
import "./state.svelte.js";
import { I as Icon } from "./Icon.js";
function onDestroy(fn) {
  /** @type {SSRContext} */
  ssr_context.r.on_destroy(fn);
}
function Chevron_left($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [["path", { "d": "m15 18-6-6 6-6" }]];
  Icon($$renderer, spread_props([
    { name: "chevron-left" },
    $$sanitized_props,
    {
      /**
       * @component @name ChevronLeft
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTUgMTgtNi02IDYtNiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/chevron-left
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
function SheetX($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      open = false,
      children,
      onClose,
      class: className = "",
      closeOnBackdrop = true,
      closeOnEscape = true,
      zIndex = 50,
      showDragHandle = true,
      header
    } = $$props;
    let dragOffset = 0;
    const pageTransition = derived(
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
      $$renderer2.push(`<!--[0--><div class="fixed touch-none inset-0 pt-8 z-50 overflow-hidden h-full w-full cursor-default" role="dialog" aria-modal="true" tabindex="-1"${attr_style("", { "z-index": zIndex })}><div class="pointer-events-none absolute inset-0"><div class="pointer-events-auto absolute bg-base-100/25 backdrop-blur-sm inset-0 flex flex-col"${attr_style(`touch-action: pan-y; transform: translateX(${stringify(dragOffset)}px); transition: ${pageTransition()}`)} role="presentation"><header class="p-2 mt-8 flex items-center justify-between"><button class="bg-primary/25 border-2 border-base-300 p-1 rounded-full flex items-center justify-left" aria-label="Retour">`);
      Chevron_left($$renderer2, {});
      $$renderer2.push(`<!----> <span>Fermer</span></button> `);
      if (header) {
        $$renderer2.push(`<!--[0--><div>`);
        header($$renderer2);
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></header> <div${attr_class(`relative flex-1 overflow-auto touch-pan-y ${stringify(className)}`)}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></div></div></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      title,
      maxWidth = "md",
      padding = "md",
      bottomNav = true,
      fullHeight = false,
      class: className = "",
      children
    } = $$props;
    const maxWidthClasses = {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
      full: "max-w-full"
    };
    const paddingClasses = { none: "", sm: "px-3", md: "px-4 md:px-6", lg: "px-6 md:px-8" };
    const heightClass = derived(() => fullHeight ? "min-h-[calc(100dvh-var(--app-header,0px))]" : "min-h-full");
    const bottomPaddingClass = derived(() => bottomNav ? "pb-28" : "");
    $$renderer2.push(`<div${attr_class(`mx-auto w-full touch-manipulation ${stringify(maxWidthClasses[maxWidth])} ${stringify(paddingClasses[padding])} ${heightClass()} ${bottomPaddingClass()} ${stringify(className)}`)}>`);
    if (title) {
      $$renderer2.push(`<!--[0--><header class="sr-only"><h1>${escape_html(title)}</h1></header>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    children($$renderer2);
    $$renderer2.push(`<!----></div>`);
  });
}
export {
  Page as P,
  SheetX as S,
  onDestroy as o
};
