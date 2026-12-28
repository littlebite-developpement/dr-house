<script lang="ts">
	let { close, lastUpdated = '11 décembre 2026' }: { close: () => void; lastUpdated?: string } =
		$props();

	const uid = $props.id();

	type Section = {
		title: string;
		paragraphs?: string[];
		bullets?: string[];
	};

	const SECTIONS: Section[] = [
		{
			title: 'Objet et acceptation',
			paragraphs: [
				"Les présentes conditions régissent l'utilisation de l'application Dr House et des services associés.",
				"En créant un compte ou en utilisant l'application, vous acceptez ces conditions. Si vous ne les acceptez pas, vous ne devez pas utiliser le service."
			]
		},
		{
			title: 'Compte et sécurité',
			paragraphs: [
				'Vous vous engagez à fournir des informations exactes et à les maintenir à jour.',
				'Vous êtes responsable de la confidentialité de vos identifiants et des actions effectuées depuis votre compte. Signalez sans délai toute utilisation non autorisée.'
			]
		},
		{
			title: 'Public et mineurs',
			paragraphs: [
				"L'utilisation par une personne mineure nécessite l'accord et la supervision de son représentant légal.",
				'Le représentant légal est responsable des informations renseignées pour le compte du mineur.'
			]
		},
		{
			title: 'Nature du service et limites médicales',
			paragraphs: [
				"Dr House est un outil d'organisation et de suivi : rendez-vous, traitements, documents et échanges avec vos professionnels de santé.",
				"L'application ne fournit ni diagnostic, ni avis médical, ni prescription, et ne remplace pas une consultation. Les informations affichées ne doivent pas conduire à retarder une consultation.",
				'En cas d’urgence ou de symptômes graves, contactez immédiatement les services d’urgence locaux.'
			]
		},
		{
			title: 'Données personnelles et de santé',
			paragraphs: [
				'Le traitement de vos données est décrit dans la politique de confidentialité de l’application.',
				'Les données de santé sont sensibles : elles sont traitées avec des mesures de sécurité renforcées et uniquement pour les finalités du service.',
				"Vous disposez de droits d'accès, de rectification, d'effacement et de portabilité, dans les limites prévues par la réglementation applicable."
			]
		},
		{
			title: 'Confidentialité et sécurité',
			paragraphs: [
				"Nous mettons en œuvre des mesures techniques et organisationnelles raisonnables pour protéger vos données.",
				"Aucun système n'est infaillible : utilisez un appareil sécurisé, ne partagez pas vos accès et protégez votre code de verrouillage.",
				"En cas d'incident de sécurité affectant vos données, vous serez informé conformément à la réglementation."
			]
		},
		{
			title: 'Utilisation acceptable',
			paragraphs: ['Vous vous engagez à ne pas :'],
			bullets: [
				'utiliser le service à des fins illégales ou trompeuses ;',
				"usurper l'identité d'une autre personne ou d'un professionnel de santé ;",
				"accéder sans autorisation à un compte ou à des données qui ne vous appartiennent pas ;",
				'perturber le fonctionnement du service ou extraire massivement ses contenus ;',
				'diffuser des contenus dangereux, faux ou portant atteinte aux droits de tiers.'
			]
		},
		{
			title: 'Notifications et rappels',
			paragraphs: [
				"Les rappels de prise de médicaments et de rendez-vous sont fournis à titre d'aide. Leur réception dépend de la connectivité, des réglages de l'appareil et des autorisations accordées.",
				"Un rappel manqué ne dispense pas d'une organisation personnelle et ne saurait engager la responsabilité de l'éditeur au-delà des limites permises par la loi."
			]
		},
		{
			title: 'Contenus et propriété intellectuelle',
			paragraphs: [
				"L'application, son nom, son logo, ses interfaces et ses textes sont protégés. Aucun droit de propriété ne vous est cédé en dehors d'un usage personnel du service.",
				"Les contenus que vous fournissez restent les vôtres. Vous accordez une licence limitée permettant leur traitement dans le cadre du service."
			]
		},
		{
			title: 'Responsabilité',
			paragraphs: [
				"Le service est fourni « en l'état », dans les limites permises par la loi applicable.",
				"L'éditeur ne peut être tenu responsable des dommages indirects résultant d'une mauvaise utilisation, d'une indisponibilité du service ou d'une décision prise sans l'avis d'un professionnel de santé.",
				"Rien dans ces conditions n'exclut une responsabilité qui ne peut légalement être exclue."
			]
		},
		{
			title: 'Modification et résiliation',
			paragraphs: [
				"Les présentes conditions peuvent évoluer. La date de mise à jour est indiquée en haut de cette page ; l'usage continu du service vaut acceptation des nouvelles conditions.",
				"Vous pouvez cesser d'utiliser l'application et demander la suppression de votre compte. Certaines données peuvent être conservées pour répondre à des obligations légales."
			]
		},
		{
			title: 'Droit applicable et contact',
			paragraphs: [
				"Les présentes conditions sont régies par le droit applicable au lieu d'établissement de l'éditeur, sans préjudice des protections impératives dont vous bénéficiez en tant que consommateur.",
				'Pour toute question relative à ces conditions, contactez-nous depuis la rubrique Profil de l’application.'
			]
		}
	];
</script>

<article class="space-y-6 px-2" aria-labelledby={`${uid}-title`}>
	<header class="space-y-1">
		<h2 id={`${uid}-title`} class="text-base font-semibold text-base-content">
			Conditions d'utilisation
		</h2>
		<p class="text-xs text-base-content/60">Dernière mise à jour : {lastUpdated}</p>
	</header>

	<div class="rounded-box border border-primary/30 bg-primary/5 p-3">
		<p class="text-sm font-semibold text-base-content">À retenir</p>
		<ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-base-content/80">
			<li>Dr House vous aide à organiser votre suivi, sans poser de diagnostic.</li>
			<li>En cas d'urgence, contactez immédiatement les services d'urgence locaux.</li>
			<li>Vos données de santé sont sensibles : protégez vos identifiants.</li>
			<li>Vous pouvez exercer vos droits sur vos données depuis l'application.</li>
		</ul>
	</div>

	{#each SECTIONS as section, index (section.title)}
		<section class="space-y-2" aria-labelledby={`${uid}-section-${index}`}>
			<h3 id={`${uid}-section-${index}`} class="text-sm font-semibold text-base-content">
				{index + 1}. {section.title}
			</h3>

			{#if section.paragraphs}
				<div class="space-y-2">
					{#each section.paragraphs as paragraph}
						<p class="text-sm leading-relaxed text-base-content/80">{paragraph}</p>
					{/each}
				</div>
			{/if}

			{#if section.bullets}
				<ul class="list-disc space-y-1 pl-5 text-sm leading-relaxed text-base-content/80">
					{#each section.bullets as bullet}
						<li>{bullet}</li>
					{/each}
				</ul>
			{/if}
		</section>
	{/each}

	<div class="border-t border-base-200 pt-2">
		<button class="btn btn-ghost w-full" type="button" onclick={close}>Fermer</button>
	</div>
</article>
