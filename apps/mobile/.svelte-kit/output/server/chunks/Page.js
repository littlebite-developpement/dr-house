import { Ht as escape_html, f as sanitize_props, h as stringify, m as spread_props, n as attr_style, o as derived, p as slot, t as attr_class } from "./server.js";
import { t as Icon } from "./Icon.js";
import { t as onDestroy } from "./index-server.js";
import "./navigation.js";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
// ../../node_modules/.bun/lucide-svelte@1.0.1+0bd1a945eeae763b/node_modules/lucide-svelte/dist/icons/chevron-left.svelte
function Chevron_left($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	/**
	* @license lucide-svelte v1.0.1 - ISC
	*
	* ISC License
	*
	* Copyright (c) 2026 Lucide Icons and Contributors
	*
	* Permission to use, copy, modify, and/or distribute this software for any
	* purpose with or without fee is hereby granted, provided that the above
	* copyright notice and this permission notice appear in all copies.
	*
	* THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
	* WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
	* MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
	* ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
	* WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
	* ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
	* OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
	*
	* ---
	*
	* The following Lucide icons are derived from the Feather project:
	*
	* airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
	*
	* The MIT License (MIT) (for the icons listed above)
	*
	* Copyright (c) 2013-present Cole Bemis
	*
	* Permission is hereby granted, free of charge, to any person obtaining a copy
	* of this software and associated documentation files (the "Software"), to deal
	* in the Software without restriction, including without limitation the rights
	* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	* copies of the Software, and to permit persons to whom the Software is
	* furnished to do so, subject to the following conditions:
	*
	* The above copyright notice and this permission notice shall be included in all
	* copies or substantial portions of the Software.
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	* SOFTWARE.
	*
	*/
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
			iconNode: [["path", { "d": "m15 18-6-6 6-6" }]],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
// src/lib/utils/cn.ts
var cn = (...inputs) => twMerge(clsx(inputs));
// src/lib/components/SheetX.svelte
function SheetX($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { open = false, children, onClose, class: className = "", closeOnBackdrop = true, closeOnEscape = true, zIndex = 50, showDragHandle = true, header } = $$props;
		let dragOffset = 0;
		let isDragging = false;
		let startX = 0;
		let pageWidth = 0;
		const DRAG_THRESHOLD = 10;
		const pageTransition = derived(() => "none");
		function handleDragMove(event) {
			if (!isDragging) return;
			const delta = event.clientX - startX;
			if (delta < DRAG_THRESHOLD) return;
			event.preventDefault();
			dragOffset = Math.max(0, Math.min(pageWidth, delta));
		}
		function handleDragEnd(event) {
			if (!isDragging) return;
			isDragging = false;
			const target = event?.target;
			if (target && event) target.releasePointerCapture(event.pointerId);
			window.removeEventListener("pointermove", handleDragMove);
			window.removeEventListener("pointerup", handleDragEnd);
			window.removeEventListener("pointercancel", handleDragEnd);
			if (dragOffset > 0) {
				onClose?.();
				dragOffset = 0;
				return;
			}
			dragOffset = 0;
			setTimeout(() => {}, 300);
		}
		onDestroy(() => {
			window.removeEventListener("pointermove", handleDragMove);
			window.removeEventListener("pointerup", handleDragEnd);
			window.removeEventListener("pointercancel", handleDragEnd);
		});
		if (open) {
			$$renderer.push(`<!--[0--><div class="fixed touch-none inset-0 pt-8 z-50 overflow-hidden h-full w-full cursor-default" role="dialog" aria-modal="true" tabindex="-1"${attr_style("", { "z-index": zIndex })}><div class="pointer-events-none absolute inset-0"><div class="pointer-events-auto absolute bg-base-100/25 backdrop-blur-sm inset-0 flex flex-col"${attr_style(`touch-action: pan-y; transform: translateX(${stringify(dragOffset)}px); transition: ${pageTransition()}`)} role="presentation"><header class="p-2 mt-8 flex items-center justify-between"><button class="btn btn-sm btn-primary btn-soft" aria-label="Retour">`);
			Chevron_left($$renderer, {});
			$$renderer.push(`<!----> <span>Fermer</span></button> `);
			if (header) {
				$$renderer.push(`<!--[0--><div>`);
				header($$renderer);
				$$renderer.push(`<!----></div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></header> <div${attr_class(`relative flex-1 overflow-auto touch-pan-y ${stringify(className)}`)}>`);
			children?.($$renderer);
			$$renderer.push(`<!----></div></div></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/components/Page.svelte
function Page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		/** Page title for accessibility */
		/** Maximum content width */
		/** Padding variant */
		/** Whether to add bottom padding for floating nav */
		/** Whether content should fill available height */
		/** Custom CSS classes */
		/** Children content */
		let { title, maxWidth = "md", padding = "md", bottomNav = true, fullHeight = false, class: className = "", children } = $$props;
		const maxWidthClasses = {
			sm: "max-w-sm",
			md: "max-w-md",
			lg: "max-w-lg",
			xl: "max-w-xl",
			full: "max-w-full"
		};
		const paddingClasses = {
			none: "",
			sm: "px-3",
			md: "px-4 md:px-6",
			lg: "px-6 md:px-8"
		};
		const heightClass = derived(() => fullHeight ? "min-h-[calc(100dvh-var(--app-header,0px))]" : "min-h-full");
		const bottomPaddingClass = derived(() => bottomNav ? "pb-28" : "");
		$$renderer.push(`<div${attr_class(`mx-auto w-full touch-manipulation ${stringify(maxWidthClasses[maxWidth])} ${stringify(paddingClasses[padding])} ${heightClass()} ${bottomPaddingClass()} ${stringify(className)}`)}>`);
		if (title) $$renderer.push(`<!--[0--><header class="sr-only"><h1>${escape_html(title)}</h1></header>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		children($$renderer);
		$$renderer.push(`<!----></div>`);
	});
}
export { SheetX as n, cn as r, Page as t };

//# sourceMappingURL=Page.js.map