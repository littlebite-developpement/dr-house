export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["favicon.png","svelte.svg","tauri.svg","vite.svg"]),
	mime_types: {".png":"image/png",".svg":"image/svg+xml"},
	client: {start:"_app/immutable/entry/start.ksZBP9fa.js",app:"_app/immutable/entry/app.CC3BOMaz.js",imports:["_app/immutable/entry/start.ksZBP9fa.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/B170L63e.js","_app/immutable/chunks/Ct2Z_n-R.js","_app/immutable/chunks/DFRWPN81.js","_app/immutable/chunks/1k-QgqWf.js","_app/immutable/entry/app.CC3BOMaz.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
