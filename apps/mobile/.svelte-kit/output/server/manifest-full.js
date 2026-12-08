export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.png","svelte.svg","tauri.svg","ads/pub-nutrition.svg","ads/pub-routine.svg","ads/pub-activite.svg","ads/pub-glycemie.svg","ads/pub-teleconsultation.svg","vite.svg"]),
	mimeTypes: {".png":"image/png",".svg":"image/svg+xml"},
	_: {
		client: {start:"_app/immutable/entry/start.DWmv_Pzt.js",app:"_app/immutable/entry/app.CDzhjKQc.js",imports:["_app/immutable/entry/start.DWmv_Pzt.js","_app/immutable/chunks/BPxpIcCV.js","_app/immutable/chunks/DWljWVqP.js","_app/immutable/chunks/Bmdc8ROG.js","_app/immutable/entry/app.CDzhjKQc.js","_app/immutable/chunks/C0vnYQH8.js","_app/immutable/chunks/DWljWVqP.js","_app/immutable/chunks/BpIa0oib.js","_app/immutable/chunks/ChUjhB0l.js","_app/immutable/chunks/BMXyBipJ.js","_app/immutable/chunks/Cs4zS5fp.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js')),
			__memo(() => import('./nodes/5.js')),
			__memo(() => import('./nodes/6.js')),
			__memo(() => import('./nodes/7.js'))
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
			},
			{
				id: "/medical",
				pattern: /^\/medical\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/messages",
				pattern: /^\/messages\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/messages/[slug]",
				pattern: /^\/messages\/([^/]+?)\/?$/,
				params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/patient",
				pattern: /^\/patient\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/profile",
				pattern: /^\/profile\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
