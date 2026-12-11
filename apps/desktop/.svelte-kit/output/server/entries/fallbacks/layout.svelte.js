import "../../chunks/server.js";
// ../../node_modules/.bun/@sveltejs+kit@3.5.2+777b7683257e6b3c/node_modules/@sveltejs/kit/src/runtime/components/layout.svelte
function Layout($$renderer, $$props) {
	const { children } = $$props;
	children($$renderer);
	$$renderer.push(`<!---->`);
}
export { Layout as default };

//# sourceMappingURL=layout.svelte.js.map