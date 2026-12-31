<script lang="ts">
	type AccountUser = {
		nom: string;
		prenom: string;
		email: string;
		photoUrl?: string | null;
	};

	type PasswordPayload = {
		currentPassword: string;
		newPassword: string;
	};

	let {
		close,
		user = null,
		onSaveProfile,
		onChangePassword,
		onChangePhoto,
		onLogout
	}: {
		close: () => void;
		user?: AccountUser | null;
		onSaveProfile?: (payload: { nom: string; prenom: string; email: string }) => void | Promise<void>;
		onChangePassword?: (payload: PasswordPayload) => void | Promise<void>;
		onChangePhoto?: (file: File) => void | Promise<void>;
		onLogout?: () => void | Promise<void>;
	} = $props();

	let nom = $state('');
	let prenom = $state('');
	let email = $state('');
	let photoPreview = $state<string | null>(null);

	let currentPassword = $state('');
	let newPassword = $state('');
	let confirmPassword = $state('');
	let passwordError = $state<string | null>(null);
	let passwordMessage = $state<string | null>(null);
	let profileMessage = $state<string | null>(null);

	// Prêt à être connecté à un state externe : resynchronise les champs quand `user` change.
	$effect(() => {
		nom = user?.nom ?? '';
		prenom = user?.prenom ?? '';
		email = user?.email ?? '';
		photoPreview = user?.photoUrl ?? null;
	});

	const initiales = $derived.by(() => {
		const source = [prenom, nom].filter(Boolean).join(' ').trim() || user?.email || 'U';
		return source
			.split(/\s+/)
			.filter(Boolean)
			.slice(0, 2)
			.map((part) => part[0]?.toUpperCase() ?? '')
			.join('');
	});

	const canSaveProfile = $derived(
		nom.trim().length > 0 && prenom.trim().length > 0 && email.trim().length > 0
	);

	const canChangePassword = $derived(
		currentPassword.length > 0 && newPassword.length > 0 && newPassword === confirmPassword
	);

	function handlePhotoChange(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;

		// Aperçu local immédiat; le branchement upload/service se fera via onChangePhoto.
		if (photoPreview?.startsWith('blob:')) URL.revokeObjectURL(photoPreview);
		photoPreview = URL.createObjectURL(file);
		void onChangePhoto?.(file);
	}

	async function handleSaveProfile() {
		profileMessage = null;
		if (!canSaveProfile) return;
		await onSaveProfile?.({
			nom: nom.trim(),
			prenom: prenom.trim(),
			email: email.trim()
		});
		profileMessage = onSaveProfile
			? 'Informations du compte enregistrées.'
			: 'Enregistrement prêt à être branché.';
	}

	async function handleChangePassword() {
		passwordError = null;
		passwordMessage = null;
		if (!currentPassword || !newPassword || !confirmPassword) {
			passwordError = 'Tous les champs du mot de passe sont requis.';
			return;
		}
		if (newPassword !== confirmPassword) {
			passwordError = 'La confirmation ne correspond pas.';
			return;
		}

		await onChangePassword?.({ currentPassword, newPassword });
		currentPassword = '';
		newPassword = '';
		confirmPassword = '';
		passwordMessage = onChangePassword
			? 'Mot de passe mis à jour.'
			: 'Changement de mot de passe prêt à être branché.';
	}

	async function handleLogout() {
		await onLogout?.();
	}
</script>

<div class="space-y-6 px-4 py-2">
	<p class="text-sm text-base-content/70">
		Gérez les informations de votre compte. Les informations personnelles et médicales sont gérées
		ailleurs.
	</p>

	<!-- Photo de profil -->
	<section class="space-y-3">
		<h3 class="text-sm font-semibold text-base-content">Photo de profil</h3>
		<div class="flex items-center gap-4">
			{#if photoPreview}
				<img
					src={photoPreview}
					alt={prenom || nom ? `${prenom} ${nom}`.trim() : 'Avatar du compte'}
					class="size-20 rounded-full object-cover ring-2 ring-base-200"
				/>
			{:else}
				<div
					class="flex size-20 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-content"
					aria-hidden="true"
				>
					{initiales}
				</div>
			{/if}

			<label class="btn btn-outline btn-sm">
				Changer la photo
				<input type="file" accept="image/*" class="hidden" onchange={handlePhotoChange} />
			</label>
		</div>
	</section>

	<div class="divider my-0"></div>

	<!-- Informations du compte -->
	<section class="space-y-3">
		<h3 class="text-sm font-semibold text-base-content">Informations du compte</h3>

		<label class="form-control w-full">
			<div class="label"><span class="label-text">Prénom</span></div>
			<input
				class="input input-bordered w-full"
				type="text"
				bind:value={prenom}
				placeholder="Prénom"
				autocomplete="given-name"
			/>
		</label>

		<label class="form-control w-full">
			<div class="label"><span class="label-text">Nom</span></div>
			<input
				class="input input-bordered w-full"
				type="text"
				bind:value={nom}
				placeholder="Nom"
				autocomplete="family-name"
			/>
		</label>

		<label class="form-control w-full">
			<div class="label"><span class="label-text">Email</span></div>
			<input
				class="input input-bordered w-full"
				type="email"
				bind:value={email}
				placeholder="email@exemple.com"
				autocomplete="email"
			/>
		</label>

		{#if profileMessage}
			<p class="text-sm text-success">{profileMessage}</p>
		{/if}

		<button class="btn btn-primary btn-sm" disabled={!canSaveProfile} onclick={handleSaveProfile}>
			Enregistrer
		</button>
	</section>

	<div class="divider my-0"></div>

	<!-- Mot de passe -->
	<section class="space-y-3 flex flex-col ">
		<h3 class="text-sm font-semibold text-base-content">Mot de passe</h3>

		<label class="form-control w-full">
			<div class="label"><span class="label-text">Mot de passe actuel</span></div>
			<input
				class="input input-bordered w-full"
				type="password"
				bind:value={currentPassword}
				autocomplete="current-password"
			/>
		</label>

		<label class="form-control w-full">
			<div class="label"><span class="label-text">Nouveau mot de passe</span></div>
			<input
				class="input input-bordered w-full"
				type="password"
				bind:value={newPassword}
				autocomplete="new-password"
			/>
		</label>

		<label class="form-control w-full">
			<div class="label"><span class="label-text">Confirmer le nouveau mot de passe</span></div>
			<input
				class="input input-bordered w-full"
				type="password"
				bind:value={confirmPassword}
				autocomplete="new-password"
			/>
		</label>

		{#if passwordError}
			<p class="text-sm text-error">{passwordError}</p>
		{/if}
		{#if passwordMessage}
			<p class="text-sm text-success">{passwordMessage}</p>
		{/if}

		<button class="btn btn-outline btn-sm" disabled={!canChangePassword} onclick={handleChangePassword}>
			Mettre à jour le mot de passe
		</button>
	</section>

	<div class="divider my-0"></div>

	<!-- Session -->
	<section class="space-y-3">
		<h3 class="text-sm font-semibold text-base-content">Session</h3>
		<button class="btn btn-error btn-outline btn-sm w-full" onclick={handleLogout}>
			Déconnexion
		</button>
	</section>

	<div class="border-t border-base-200 pt-2">
		<button class="btn btn-ghost w-full" onclick={close}>Fermer</button>
	</div>
</div>
