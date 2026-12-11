<script lang="ts">
	import { tick } from 'svelte';
	import { getVersion } from '@tauri-apps/api/app';
	import Monitor from 'lucide-svelte/icons/monitor';
	import Moon from 'lucide-svelte/icons/moon';
	import Sun from 'lucide-svelte/icons/sun';
	import {
		settingsStore,
		type NotificationKey,
		type TextSizePreference,
		type ThemePreference
	} from '#lib/states/settings.svelte.ts';

	let { close }: { close: () => void } = $props();

	const uid = $props.id();

	const THEME_OPTIONS: { value: ThemePreference; label: string; icon: typeof Monitor }[] = [
		{ value: 'system', label: 'Système', icon: Monitor },
		{ value: 'light', label: 'Clair', icon: Sun },
		{ value: 'dark', label: 'Sombre', icon: Moon }
	];

	const TEXT_SIZE_OPTIONS: { value: TextSizePreference; label: string }[] = [
		{ value: 'normal', label: 'Normal' },
		{ value: 'large', label: 'Grand' }
	];

	const NOTIFICATIONS: { key: NotificationKey; label: string; description: string }[] = [
		{
			key: 'medicaments',
			label: 'Rappels de médicaments',
			description: 'Prises et traitements planifiés.'
		},
		{
			key: 'rendezVous',
			label: 'Rappels de rendez-vous',
			description: 'Consultations et examens à venir.'
		},
		{
			key: 'messages',
			label: 'Nouveaux messages',
			description: 'Réponses de vos professionnels de santé.'
		},
		{
			key: 'sons',
			label: 'Sons et vibration',
			description: 'Alertes sonores lors des rappels.'
		}
	];

	let version = $state('0.1.0');
	let storageLabel = $state<string | null>(null);
	let confirmReset = $state(false);
	let resetPending = $state(false);
	let resetMessage = $state<string | null>(null);
	let confirmResetBtn = $state<HTMLButtonElement | null>(null);

	function formatBytes(bytes: number): string {
		if (bytes < 1024) return `${bytes} o`;
		const units = ['Ko', 'Mo', 'Go'];
		let value = bytes / 1024;
		let unit = 0;
		while (value >= 1024 && unit < units.length - 1) {
			value /= 1024;
			unit++;
		}
		return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unit]}`;
	}

	async function refreshStorageUsage() {
		try {
			const estimate = await navigator.storage?.estimate?.();
			if (estimate?.usage != null) storageLabel = formatBytes(estimate.usage);
		} catch {
			// API de stockage indisponible : on laisse la valeur vide.
		}
	}

	$effect(() => {
		settingsStore.init();
		void refreshStorageUsage();

		getVersion()
			.then((value) => (version = value))
			.catch(() => {
				// Hors environnement Tauri : on garde la version de repli.
			});
	});

	async function handleReset() {
		resetMessage = null;

		if (!confirmReset) {
			confirmReset = true;
			await tick();
			confirmResetBtn?.focus();
			return;
		}

		resetPending = true;
		try {
			settingsStore.reset();
			resetMessage = 'Préférences réinitialisées.';
		} finally {
			resetPending = false;
			confirmReset = false;
		}
	}
</script>

<div class="px-4 py-2">
	<p class="text-sm text-base-content/70">
		Paramètres de l'application. Ils s'appliquent uniquement à cet appareil et ne modifient ni votre
		compte ni vos données médicales.
	</p>

	<!-- Apparence -->
	<section class="space-y-4" aria-labelledby={`${uid}-appearance-title`}>
		<h3 id={`${uid}-appearance-title`} class="text-sm font-semibold text-base-content">
			Apparence
		</h3>

		<fieldset class="form-control w-full">
			<legend class="label-text mb-1">Thème</legend>
			<div class="grid grid-cols-3 gap-2">
				{#each THEME_OPTIONS as option (option.value)}
					{@const Icon = option.icon}
					<label
						class="flex min-h-16 cursor-pointer flex-col items-center justify-center gap-1 rounded-btn border border-base-300 px-2 py-2 text-center transition-colors has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2"
					>
						<input
							class="sr-only"
							type="radio"
							name={`${uid}-theme`}
							value={option.value}
							checked={settingsStore.theme === option.value}
							onchange={() => settingsStore.setTheme(option.value)}
						/>
						<Icon size={18} aria-hidden="true" />
						<span class="text-xs font-medium">{option.label}</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<fieldset class="form-control w-full">
			<legend class="label-text mb-1">Taille du texte</legend>
			<div class="grid grid-cols-2 gap-2">
				{#each TEXT_SIZE_OPTIONS as option (option.value)}
					<label
						class="flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-btn border border-base-300 px-3 py-2 transition-colors has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2"
					>
						<input
							class="sr-only"
							type="radio"
							name={`${uid}-text-size`}
							value={option.value}
							checked={settingsStore.textSize === option.value}
							onchange={() => settingsStore.setTextSize(option.value)}
						/>
						<span class={option.value === 'large' ? 'text-base font-semibold' : 'text-sm font-medium'}>
							Aa
						</span>
						<span class="text-xs text-base-content/70">{option.label}</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<label class="flex items-center justify-between gap-4 py-1">
			<span>
				<span class="block text-sm font-medium">Réduire les animations</span>
				<span class="block text-xs text-base-content/60">
					Supprime les transitions et effets de mouvement.
				</span>
			</span>
			<input
				class="toggle toggle-primary shrink-0"
				type="checkbox"
				checked={settingsStore.reduceMotion}
				onchange={(event) => settingsStore.setReduceMotion(event.currentTarget.checked)}
			/>
		</label>
	</section>

	<div class="divider my-0"></div>

	<!-- Notifications -->
	<section class="space-y-2" aria-labelledby={`${uid}-notifications-title`}>
		<h3 id={`${uid}-notifications-title`} class="text-sm font-semibold text-base-content">
			Notifications
		</h3>

		{#each NOTIFICATIONS as item (item.key)}
			<label class="flex items-start justify-between gap-4 py-2">
				<span>
					<span class="block text-sm font-medium">{item.label}</span>
					<span class="block text-xs text-base-content/60">{item.description}</span>
				</span>
				<input
					class="toggle toggle-primary mt-0.5 shrink-0"
					type="checkbox"
					checked={settingsStore.notifications[item.key]}
					onchange={(event) =>
						settingsStore.setNotification(item.key, event.currentTarget.checked)}
				/>
			</label>
		{/each}

		<p class="text-xs text-base-content/60">
			Les préférences sont enregistrées sur cet appareil. L'envoi effectif des notifications sera
			activé avec le service dédié.
		</p>
	</section>

	<div class="divider my-0"></div>

	<!-- Données -->
	<section class="space-y-2" aria-labelledby={`${uid}-data-title`}>
		<h3 id={`${uid}-data-title`} class="text-sm font-semibold text-base-content">Données</h3>

		<div class="flex items-center justify-between rounded-box bg-base-200/60 px-3 py-2">
			<span class="text-sm">Stockage local utilisé</span>
			<span class="text-sm font-medium">{storageLabel ?? '—'}</span>
		</div>

		{#if confirmReset}
			<div class="space-y-3 rounded-box border border-error/30 bg-error/5 p-3">
				<p class="text-sm text-base-content">
					Réinitialiser tous les paramètres de l'application ? Cette action ne touche pas à votre
					compte.
				</p>
				<div class="grid grid-cols-2 gap-2">
					<button
						bind:this={confirmResetBtn}
						class="btn btn-error min-h-11"
						type="button"
						disabled={resetPending}
						aria-busy={resetPending}
						onclick={handleReset}
					>
						{#if resetPending}
							<span class="loading loading-spinner loading-sm" aria-hidden="true"></span>
						{/if}
						Confirmer
					</button>
					<button
						class="btn btn-ghost min-h-11"
						type="button"
						disabled={resetPending}
						onclick={() => (confirmReset = false)}
					>
						Annuler
					</button>
				</div>
			</div>
		{:else}
			<button class="btn btn-error btn-outline w-full" type="button" onclick={handleReset}>
				Réinitialiser les préférences
			</button>
		{/if}

		{#if resetMessage}
			<p class="text-sm text-success" role="status">{resetMessage}</p>
		{/if}
	</section>

	<div class="divider my-0"></div>

	<!-- À propos -->
	<section class="space-y-2" aria-labelledby={`${uid}-about-title`}>
		<h3 id={`${uid}-about-title`} class="text-sm font-semibold text-base-content">À propos</h3>
		<div class="flex items-center justify-between rounded-box bg-base-200/60 px-3 py-2">
			<span class="text-sm">Version de l'application</span>
			<span class="text-sm font-medium">{version}</span>
		</div>
	</section>

	<div class="border-t border-base-200 pt-2">
		<button class="btn btn-ghost w-full" type="button" onclick={close}>Fermer</button>
	</div>
</div>
