import { Ht as escape_html, Mt as attr, Nt as clsx, h as stringify, n as attr_style, o as derived, t as attr_class } from "./server.js";
import { t as onDestroy } from "./index-server.js";
import "./navigation.js";
// src/lib/components/Container.svelte
function Container($$renderer, $$props) {
	let { children, class: className = "", style = "", reveal = false, delay = 0 } = $$props;
	$$renderer.push(`<div${attr_class(clsx(className))}${attr_style(style, { "--reveal-delay": `${stringify(delay)}ms` })}${attr("data-reveal", reveal)}>`);
	children($$renderer);
	$$renderer.push(`<!----></div>`);
}
// src/lib/components/SheetY.svelte
function SheetY($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { open = false, title = "", children, onClose, class: className = "", closeOnBackdrop = true, closeOnEscape = true, showDragHandle = true } = $$props;
		let dragOffset = 0;
		let isDragging = false;
		let startY = 0;
		let sheetHeight = 0;
		const currentHeight = derived(() => sheetHeight + dragOffset);
		const sheetTransition = derived(() => "none");
		function handleDragMove(event) {
			if (!isDragging) return;
			const delta = startY - event.clientY;
			if (delta > -10) return;
			event.preventDefault();
			dragOffset = Math.max(-0, Math.min(0, delta));
		}
		function finishDrag() {
			isDragging = false;
			if (currentHeight() < 0) {
				onClose?.();
				dragOffset = 0;
				return;
			}
			dragOffset = 0;
			setTimeout(() => {}, 300);
		}
		function handleDragEnd(event) {
			if (!isDragging) return;
			const target = event?.target;
			if (target && event) target.releasePointerCapture(event.pointerId);
			window.removeEventListener("pointermove", handleDragMove);
			window.removeEventListener("pointerup", handleDragEnd);
			window.removeEventListener("pointercancel", handleDragEnd);
			finishDrag();
		}
		onDestroy(() => {
			window.removeEventListener("pointermove", handleDragMove);
			window.removeEventListener("pointerup", handleDragEnd);
			window.removeEventListener("pointercancel", handleDragEnd);
		});
		if (open) {
			$$renderer.push(`<!--[0--><div class="fixed inset-x-0 bottom-0 z-50 overflow-hidden" style="top: var(--app-header, 0px)" role="dialog" tabindex="-1"${attr("aria-labelledby", title ? "bottomsheet-title" : void 0)}><button type="button" tabindex="-1" class="absolute inset-0 h-full w-full cursor-default" aria-label="Fermer le panneau"></button> <div class="pointer-events-none absolute inset-0"><div class="pointer-events-auto absolute inset-x-0 bottom-0"${attr_style(`touch-action: pan-y; height: ${stringify(sheetHeight)}px; transform: translateY(calc(100% - ${stringify(currentHeight())}px)); transition: ${sheetTransition()}`)} role="presentation">`);
			Container($$renderer, {
				class: `flex h-full flex-col overflow-hidden rounded-t-2xl shadow-2xl bg-base-100/25 backdrop-blur-md ${stringify(className)}`,
				reveal: true,
				children: ($$renderer) => {
					if (showDragHandle) $$renderer.push(`<!--[0--><div class="flex shrink-0 justify-center pt-2 pb-1" aria-hidden="true"><span class="h-1.5 w-10 rounded-full bg-base-content/25"></span></div>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> `);
					if (title) $$renderer.push(`<!--[0--><header class="border-b border-base-200 p-4"><div class="flex items-center justify-between"><h2 id="bottomsheet-title" class="text-lg font-semibold text-base-content">${escape_html(title)}</h2> <button class="btn btn-ghost btn-circle btn-sm" aria-label="Fermer"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div></header>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--> <div class="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-6 py-4">`);
					children($$renderer);
					$$renderer.push(`<!----></div>`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
export { Container as n, SheetY as t };

//# sourceMappingURL=SheetY.js.map