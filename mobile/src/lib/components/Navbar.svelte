<script lang="ts">
	import { page } from '$app/state';
	import CircleUserRound from '@lucide/svelte/icons/circle-user-round';
	import HandHeart from '@lucide/svelte/icons/hand-heart';
	import Hospital from '@lucide/svelte/icons/hospital';
	import House from '@lucide/svelte/icons/house';
	import MessageCircle from '@lucide/svelte/icons/message-circle';

	type Item = {
		key: string;
		label: string;
		href: string;
		Icon: typeof House;
	};

	const ITEMS: Item[] = [
		{ key: 'home', label: 'Accueil', href: '/', Icon: House },
		{ key: 'messages', label: 'Messages', href: '/messages', Icon: MessageCircle },
		{ key: 'routine', label: 'Routine', href: '/patient', Icon: HandHeart },
		{ key: 'medical', label: 'Hôpitaux', href: '/medical', Icon: Hospital },
		{ key: 'profile', label: 'Profil', href: '/profile', Icon: CircleUserRound }
	];

	/* the URL is the single source of truth for the lit tab —
	   deep links and back/forward keep the highlight honest */
	const keyForPath = (path: string): string => {
		if (path.startsWith('/messages')) return 'messages';
		if (path.startsWith('/patient')) return 'routine';
		if (path.startsWith('/medical')) return 'medical';
		if (path.startsWith('/profile')) return 'profile';
		return 'home';
	};

	const active = $derived(keyForPath(page.url.pathname));
</script>

<div class="fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pt-2 pb-8 pointer-events-none sm:pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
	<nav
		class="gnav flex items-center justify-between w-full max-w-90 p-1 rounded-full pointer-events-auto backdrop-blur-2xl bg-primary/25 border-primary/35 shadow-sm"
		aria-label="Navigation principale"
	>
		{#each ITEMS as { key, label, href, Icon } (key)}
			<a
				href={href}
				class="gnav-item flex items-center justify-center w-13 h-13 rounded-full transition-all duration-220 ease-in-out text-(--accent-ink) opacity-80 hover:opacity-100 active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent-ink)"
				data-active={active === key}
				class:p-4={active === key}
				aria-label={label}
				aria-current={active === key ? 'page' : undefined}
			>
				<Icon size={22} strokeWidth={2} />
				<span class="gnav-label">{label}</span>
			</a>
		{/each}
	</nav>
</div>

<style>
	/* token nécessaire pour la couleur du texte / focus (dérivé du thème daisyUI) */
	.gnav {
		--accent-ink: color-mix(
			in oklab,
			var(--color-primary, #22c55e) 45%,
			var(--color-base-content, #14532d)
		);
	}

	/* pilule active — largeur animée plus lisible en CSS */
	.gnav-item[data-active='true'] {
		width: auto;
		background: var(--color-base-100, #ffffff);
		opacity: 1;
		box-shadow: 0 2px 10px -2px rgba(0, 0, 0, 0.18);
	}

	.gnav-label {
		max-width: 0;
		margin-left: 0;
		overflow: hidden;
		white-space: nowrap;
		font-size: 15px;
		font-weight: 500;
		line-height: 1;
		opacity: 0;
		transition:
			max-width 260ms ease,
			margin-left 260ms ease,
			opacity 180ms ease;
	}

	.gnav-item[data-active='true'] .gnav-label {
		max-width: 7rem;
		margin-left: 0.5rem;
		opacity: 1;
	}
</style>
