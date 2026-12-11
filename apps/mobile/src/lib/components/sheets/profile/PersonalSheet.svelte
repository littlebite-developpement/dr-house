<script lang="ts">
	import { tick } from 'svelte';
	import { GroupeSanguin, Sexe } from 'dr-house-shared/domaine/entites/enums.js';

	type PersonalProfile = {
		telephone: string;
		dateNaissance: Date | string | null;
		sexe: Sexe | null;
		poids: number | null;
		taille: number | null;
		groupeSanguin: GroupeSanguin | null;
	};

	type PersonalPayload = {
		telephone: string;
		dateNaissance: Date;
		sexe: Sexe;
		poids: number | null;
		taille: number | null;
		groupeSanguin: GroupeSanguin | null;
	};

	type PersonalField =
		| 'telephone'
		| 'dateNaissance'
		| 'sexe'
		| 'poids'
		| 'taille'
		| 'groupeSanguin';
	type PersonalErrors = Partial<Record<PersonalField, string>>;

	let {
		close,
		user = null,
		onSave
	}: {
		close: () => void;
		user?: PersonalProfile | null;
		onSave?: (payload: PersonalPayload) => void | Promise<void>;
	} = $props();

	const uid = $props.id();

	const SEXE_OPTIONS = [
		{ value: Sexe.MASCULIN, label: 'Masculin' },
		{ value: Sexe.FEMININ, label: 'Féminin' }
	] as const;

	const GROUPES_SANGUINS = Object.values(GroupeSanguin);

	let telephone = $state('');
	let dateNaissance = $state('');
	let sexe = $state<Sexe | ''>('');
	let poids = $state('');
	let taille = $state('');
	let groupeSanguin = $state<GroupeSanguin | ''>('');

	let errors = $state<PersonalErrors>({});
	let message = $state<string | null>(null);
	let pending = $state(false);
	let summaryEl = $state<HTMLDivElement | null>(null);

	function toDateInputValue(value: Date | string | null): string {
		if (!value) return '';
		const date = value instanceof Date ? value : new Date(value);
		if (Number.isNaN(date.getTime())) return '';
		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, '0');
		const day = String(date.getDate()).padStart(2, '0');
		return `${year}-${month}-${day}`;
	}

	const todayInput = toDateInputValue(new Date());

	const age = $derived.by(() => {
		if (!dateNaissance) return null;
		const birth = new Date(`${dateNaissance}T00:00:00`);
		if (Number.isNaN(birth.getTime()) || birth > new Date()) return null;
		const today = new Date();
		let years = today.getFullYear() - birth.getFullYear();
		const monthDiff = today.getMonth() - birth.getMonth();
		if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) years--;
		return years;
	});

	function errorEntries<T extends string>(source: Partial<Record<T, string>>): [T, string][] {
		return (Object.entries(source) as unknown as [T, string | undefined][]).filter(
			(entry): entry is [T, string] => Boolean(entry[1])
		);
	}

	const errorList = $derived(errorEntries<PersonalField>(errors));

	const describedBy = (...ids: (string | undefined | false)[]) =>
		ids.filter(Boolean).join(' ') || undefined;

	// Prêt à être connecté au state utilisateur : resynchronise quand `user` change.
	$effect(() => {
		telephone = user?.telephone ?? '';
		dateNaissance = toDateInputValue(user?.dateNaissance ?? null);
		sexe = user?.sexe ?? '';
		poids = user?.poids != null ? String(user.poids) : '';
		taille = user?.taille != null ? String(user.taille) : '';
		groupeSanguin = user?.groupeSanguin ?? '';
		errors = {};
		message = null;
	});

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		message = null;

		const nextErrors: PersonalErrors = {};
		const trimmedPhone = telephone.trim();

		if (!trimmedPhone) {
			nextErrors.telephone = 'Le numéro de téléphone est requis.';
		} else if (!/^\+?[0-9\s().-]{7,20}$/.test(trimmedPhone)) {
			nextErrors.telephone = 'Saisissez un numéro de téléphone valide.';
		}

		let birthDate: Date | null = null;
		if (!dateNaissance) {
			nextErrors.dateNaissance = 'La date de naissance est requise.';
		} else {
			birthDate = new Date(`${dateNaissance}T00:00:00`);
			if (Number.isNaN(birthDate.getTime())) {
				nextErrors.dateNaissance = 'La date de naissance est invalide.';
			} else if (birthDate > new Date()) {
				nextErrors.dateNaissance = 'La date de naissance ne peut pas être dans le futur.';
			}
		}

		if (!sexe) nextErrors.sexe = 'Sélectionnez le sexe.';

		const poidsValue = poids.trim() ? Number(poids.replace(',', '.')) : null;
		if (poidsValue !== null && (!Number.isFinite(poidsValue) || poidsValue <= 0 || poidsValue > 500)) {
			nextErrors.poids = 'Le poids doit être compris entre 0 et 500 kg.';
		}

		const tailleValue = taille.trim() ? Number(taille.replace(',', '.')) : null;
		if (tailleValue !== null && (!Number.isFinite(tailleValue) || tailleValue <= 0 || tailleValue > 300)) {
			nextErrors.taille = 'La taille doit être comprise entre 0 et 300 cm.';
		}

		errors = nextErrors;
		if (errorList.length > 0) {
			await tick();
			summaryEl?.focus();
			return;
		}

		pending = true;
		try {
			await onSave?.({
				telephone: trimmedPhone,
				dateNaissance: birthDate as Date,
				sexe: sexe as Sexe,
				poids: poidsValue,
				taille: tailleValue,
				groupeSanguin: (groupeSanguin || null) as GroupeSanguin | null
			});
			message = onSave
				? 'Informations personnelles enregistrées.'
				: 'Enregistrement prêt à être branché.';
		} finally {
			pending = false;
		}
	}
</script>

<div class="space-y-6 px-2">
	<p class="text-sm text-base-content/70">
		Renseignez vos informations personnelles. Les données médicales détaillées restent gérées dans
		votre dossier médical.
	</p>

	<form class="space-y-6" novalidate aria-labelledby={`${uid}-personal-title`} onsubmit={handleSubmit}>
		<h2 id={`${uid}-personal-title`} class="sr-only">Informations personnelles</h2>

		{#if errorList.length > 0}
			<div
				bind:this={summaryEl}
				tabindex="-1"
				role="alert"
				aria-labelledby={`${uid}-error-title`}
				class="rounded-box border border-error/40 bg-error/10 p-3"
			>
				<p id={`${uid}-error-title`} class="text-sm font-semibold text-error">
					Corrigez les erreurs suivantes
				</p>
				<ul class="mt-1 list-disc space-y-1 pl-5 text-sm text-error">
					{#each errorList as [field, text] (field)}
						<li><a class="link" href={`#${uid}-${field}`}>{text}</a></li>
					{/each}
				</ul>
			</div>
		{/if}

		<!-- Contact -->
		<section class="space-y-3" aria-labelledby={`${uid}-contact-title`}>
			<h3 id={`${uid}-contact-title`} class="text-sm font-semibold text-base-content">Contact</h3>

			<div class="form-control w-full">
				<label class="label" for={`${uid}-telephone`}>
					<span class="label-text">Numéro de téléphone</span>
				</label>
				<input
					id={`${uid}-telephone`}
					class="input input-bordered w-full"
					type="tel"
					inputmode="tel"
					bind:value={telephone}
					placeholder="+221 77 000 00 00"
					autocomplete="tel"
					aria-invalid={Boolean(errors.telephone)}
					aria-describedby={describedBy(errors.telephone && `${uid}-telephone-error`)}
				/>
				{#if errors.telephone}
					<p id={`${uid}-telephone-error`} class="mt-1 text-sm text-error">{errors.telephone}</p>
				{/if}
			</div>
		</section>

		<div class="divider my-0"></div>

		<!-- Identité -->
		<section class="space-y-3" aria-labelledby={`${uid}-identity-title`}>
			<h3 id={`${uid}-identity-title`} class="text-sm font-semibold text-base-content">Identité</h3>

			<div class="grid gap-3 sm:grid-cols-2">
				<div class="form-control w-full">
					<label class="label" for={`${uid}-dateNaissance`}>
						<span class="label-text">Date de naissance</span>
					</label>
					<input
						id={`${uid}-dateNaissance`}
						class="input input-bordered w-full"
						type="date"
						bind:value={dateNaissance}
						min="1900-01-01"
						max={todayInput}
						autocomplete="bday"
						aria-invalid={Boolean(errors.dateNaissance)}
						aria-describedby={describedBy(
							errors.dateNaissance && `${uid}-dateNaissance-error`
						)}
					/>
					{#if errors.dateNaissance}
						<p id={`${uid}-dateNaissance-error`} class="mt-1 text-sm text-error">
							{errors.dateNaissance}
						</p>
					{/if}
				</div>

				<div class="form-control w-full">
					<span class="label"><span class="label-text">Âge</span></span>
					<div
						class="flex min-h-12 items-center justify-between rounded-btn border border-base-300 bg-base-200 px-3"
						aria-live="polite"
					>
						<span class="text-base-content/70">Calculé</span>
						<span class="badge badge-primary badge-lg">
							{age === null ? '—' : `${age} ans`}
						</span>
					</div>
					<p class="mt-1 text-xs text-base-content/60">Calculé à partir de la date de naissance.</p>
				</div>
			</div>

			<fieldset
				id={`${uid}-sexe`}
				class="form-control w-full"
				aria-describedby={describedBy(errors.sexe && `${uid}-sexe-error`)}
			>
				<legend class="label-text mb-1">Sexe</legend>
				<div class="grid grid-cols-2 gap-2">
					{#each SEXE_OPTIONS as option (option.value)}
						<label
							class="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-btn border border-base-300 px-3 transition-colors has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:ring-2 has-focus-visible:ring-primary has-focus-visible:ring-offset-2"
						>
							<input
								class="radio radio-primary radio-sm"
								type="radio"
								name={`${uid}-sexe`}
								value={option.value}
								bind:group={sexe}
							/>
							<span class="text-sm font-medium">{option.label}</span>
						</label>
					{/each}
				</div>
				{#if errors.sexe}
					<p id={`${uid}-sexe-error`} class="mt-1 text-sm text-error">{errors.sexe}</p>
				{/if}
			</fieldset>
		</section>

		<div class="divider my-0"></div>

		<!-- Mensurations -->
		<section class="space-y-3" aria-labelledby={`${uid}-body-title`}>
			<h3 id={`${uid}-body-title`} class="text-sm font-semibold text-base-content">Mensurations</h3>

			<div class="grid gap-3 sm:grid-cols-2">
				<div class="form-control w-full">
					<label class="label" for={`${uid}-poids`}>
						<span class="label-text">Poids (kg)</span>
					</label>
					<input
						id={`${uid}-poids`}
						class="input input-bordered w-full"
						type="number"
						inputmode="decimal"
						min="0"
						max="500"
						step="0.1"
						bind:value={poids}
						placeholder="Ex. 70"
						aria-invalid={Boolean(errors.poids)}
						aria-describedby={describedBy(errors.poids && `${uid}-poids-error`)}
					/>
					{#if errors.poids}
						<p id={`${uid}-poids-error`} class="mt-1 text-sm text-error">{errors.poids}</p>
					{/if}
				</div>

				<div class="form-control w-full">
					<label class="label" for={`${uid}-taille`}>
						<span class="label-text">Taille (cm)</span>
					</label>
					<input
						id={`${uid}-taille`}
						class="input input-bordered w-full"
						type="number"
						inputmode="decimal"
						min="0"
						max="300"
						step="0.1"
						bind:value={taille}
						placeholder="Ex. 175"
						aria-invalid={Boolean(errors.taille)}
						aria-describedby={describedBy(errors.taille && `${uid}-taille-error`)}
					/>
					{#if errors.taille}
						<p id={`${uid}-taille-error`} class="mt-1 text-sm text-error">{errors.taille}</p>
					{/if}
				</div>
			</div>

			<div class="form-control w-full">
				<label class="label" for={`${uid}-groupeSanguin`}>
					<span class="label-text">Groupe sanguin</span>
				</label>
				<select
					id={`${uid}-groupeSanguin`}
					class="select select-bordered w-full"
					bind:value={groupeSanguin}
					aria-invalid={Boolean(errors.groupeSanguin)}
					aria-describedby={describedBy(
						errors.groupeSanguin && `${uid}-groupeSanguin-error`
					)}
				>
					<option value="">Non renseigné</option>
					{#each GROUPES_SANGUINS as groupe (groupe)}
						<option value={groupe}>{groupe}</option>
					{/each}
				</select>
				{#if errors.groupeSanguin}
					<p id={`${uid}-groupeSanguin-error`} class="mt-1 text-sm text-error">
						{errors.groupeSanguin}
					</p>
				{/if}
			</div>
		</section>

		{#if message}
			<p class="text-sm text-success" role="status">{message}</p>
		{/if}

		<button class="btn btn-primary w-full" type="submit" disabled={pending} aria-busy={pending}>
			{#if pending}
				<span class="loading loading-spinner loading-sm" aria-hidden="true"></span>
			{/if}
			Enregistrer
		</button>
	</form>

	<div class="border-t border-base-200 pt-2">
		<button class="btn btn-ghost w-full" type="button" onclick={close}>Fermer</button>
	</div>
</div>
