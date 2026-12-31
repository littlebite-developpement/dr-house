
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/medical" | "/messages" | "/messages/[slug]" | "/profile" | "/routine";
		RouteParams(): {
			"/messages/[slug]": { slug: string }
		};
		LayoutParams(): {
			"/": { slug?: string | undefined };
			"/medical": Record<string, never>;
			"/messages": { slug?: string | undefined };
			"/messages/[slug]": { slug: string };
			"/profile": Record<string, never>;
			"/routine": Record<string, never>
		};
		Pathname(): "/" | "/medical" | "/messages" | `/messages/${string}` & {} | "/profile" | "/routine";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/favicon.png" | "/svelte.svg" | "/tauri.svg" | "/ads/pub-nutrition.svg" | "/ads/pub-routine.svg" | "/ads/pub-activite.svg" | "/ads/pub-glycemie.svg" | "/ads/pub-teleconsultation.svg" | "/vite.svg" | string & {};
	}
}