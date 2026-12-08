import "../../chunks/server.js";
// ../../node_modules/.bun/@sveltejs+kit@2.70.4+777b7683257e6b3c/node_modules/@sveltejs/kit/src/runtime/components/svelte-5/layout.svelte
function Layout($$renderer, $$props) {
	let { children } = $$props;
	children($$renderer);
	$$renderer.push(`<!---->`);
}
export { Layout as default };
