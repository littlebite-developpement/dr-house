import { f as sanitize_props, m as spread_props, p as slot } from "./server.js";
import { t as Icon } from "./Icon.js";
// ../../node_modules/.bun/lucide-svelte@1.0.1+0bd1a945eeae763b/node_modules/lucide-svelte/dist/icons/send-horizontal.svelte
function Send_horizontal($$renderer, $$props) {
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
		{ name: "send-horizontal" },
		$$sanitized_props,
		{
			/**
			* @component @name SendHorizontal
			* @description Lucide SVG icon component, renders SVG Element with children.
			*
			* @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMy43MTQgMy4wNDhhLjQ5OC40OTggMCAwIDAtLjY4My42MjdsMi44NDMgNy42MjdhMiAyIDAgMCAxIDAgMS4zOTZsLTIuODQyIDcuNjI3YS40OTguNDk4IDAgMCAwIC42ODIuNjI3bDE4LTguNWEuNS41IDAgMCAwIDAtLjkwNHoiIC8+CiAgPHBhdGggZD0iTTYgMTJoMTYiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/send-horizontal
			* @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
			*
			* @param {Object} props - Lucide icons props and any valid SVG attribute
			* @returns {FunctionalComponent} Svelte component
			*
			*/
			iconNode: [["path", { "d": "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" }], ["path", { "d": "M6 12h16" }]],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
// src/lib/states/chat.svelte.ts
var MOI = "1";
var ilYa = (minutes) => /* @__PURE__ */ new Date(Date.now() - minutes * 6e4);
var ChatStore = class {
	constructor() {
		this.moiId = MOI;
		this.discussions = [
			{
				id: "1",
				sender: "Dr Sira Dieng",
				avatar: null,
				unreadCount: 2,
				messages: [
					{
						id: "m1",
						roomId: "1",
						userId: MOI,
						message: "Bonjour docteur, ma glycémie était à 1,4 g/L ce matin.",
						createdAt: ilYa(95)
					},
					{
						id: "m2",
						roomId: "1",
						userId: "2",
						message: "Bonjour. Merci de l’avoir notée, continuez à la mesurer chaque matin.",
						createdAt: ilYa(40)
					},
					{
						id: "m3",
						roomId: "1",
						userId: "2",
						message: "Nous en reparlerons lors de votre prochain rendez-vous.",
						createdAt: ilYa(38)
					}
				]
			},
			{
				id: "2",
				sender: "Assistant Dr House",
				avatar: null,
				unreadCount: 0,
				messages: [{
					id: "m4",
					roomId: "2",
					userId: MOI,
					message: "Quels aliments dois-je éviter ?",
					createdAt: ilYa(300)
				}, {
					id: "m5",
					roomId: "2",
					userId: "2",
					message: "Limitez les boissons sucrées et privilégiez les légumes et les fibres.",
					createdAt: ilYa(299)
				}]
			},
			{
				id: "3",
				sender: "Pharmacie Centrale",
				avatar: null,
				unreadCount: 0,
				messages: [{
					id: "m6",
					roomId: "3",
					userId: "2",
					message: "Votre ordonnance est prête, vous pouvez passer la récupérer.",
					createdAt: ilYa(1500)
				}]
			},
			{
				id: "4",
				sender: "Dr Racine Diop",
				avatar: null,
				unreadCount: 1,
				messages: [{
					id: "m7",
					roomId: "4",
					userId: "2",
					message: "Bonjour, j ai des questions sur mon traitement.",
					createdAt: ilYa(10)
				}]
			},
			{
				id: "5",
				sender: "Dr Ebeidy Fall",
				avatar: null,
				unreadCount: 0,
				messages: [{
					id: "m8",
					roomId: "5",
					userId: "2",
					message: "Bonjour, j ai des questions sur mon traitement.",
					createdAt: ilYa(10)
				}]
			},
			{
				id: "6",
				sender: "Dr Woury Diallo",
				avatar: null,
				unreadCount: 0,
				messages: [{
					id: "m9",
					roomId: "6",
					userId: "2",
					message: "Bonjour, j ai des questions sur mon traitement.",
					createdAt: ilYa(10)
				}]
			}
		];
	}
	/** Discussions triées par date du dernier message (la plus récente en premier). */
	get triees() {
		const date = (d) => {
			const dernier = d.messages.at(-1);
			return dernier ? dernier.createdAt.getTime() : 0;
		};
		return [...this.discussions].sort((a, b) => date(b) - date(a));
	}
	get nonLusTotal() {
		return this.discussions.reduce((total, d) => total + d.unreadCount, 0);
	}
	trouver(id) {
		return this.discussions.find((d) => d.id === id);
	}
	receiveMessage(discussionId, text) {
		const d = this.trouver(discussionId);
		if (!d) return;
		d.messages.push({
			id: crypto.randomUUID(),
			roomId: discussionId,
			userId: "2",
			message: text,
			createdAt: /* @__PURE__ */ new Date()
		});
		d.unreadCount++;
	}
	sendMessage(discussionId, text) {
		const d = this.trouver(discussionId);
		const contenu = text.trim();
		if (!d || !contenu) return;
		d.messages.push({
			id: crypto.randomUUID(),
			roomId: discussionId,
			userId: this.moiId,
			message: contenu,
			createdAt: /* @__PURE__ */ new Date()
		});
	}
	markAsRead(discussionId) {
		const d = this.trouver(discussionId);
		if (d) d.unreadCount = 0;
	}
};
var chatStore = new ChatStore();
export { Send_horizontal as n, chatStore as t };

//# sourceMappingURL=chat.svelte.js.map