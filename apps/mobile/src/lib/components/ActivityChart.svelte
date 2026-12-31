<script lang="ts">
	import { ArcChart } from 'layerchart';
	import { Footprints, Flame, MapPin } from '@lucide/svelte';

	type Props = {
		steps?: number;
		maxSteps?: number;
		calories?: number;
		maxCalories?: number;
		distance?: number;
		maxDistance?: number;
		size?: number;
		strokeWidth?: number;
		gap?: number;
	};

	let {
		steps = 0,
		maxSteps = 10000,
		calories = 0,
		maxCalories = 500,
		distance = 0,
		maxDistance = 8,
		size = 200,
		strokeWidth = 12,
		gap = 6
	}: Props = $props();

	type Stat = {
		Icon: typeof Footprints;
		label: string;
		value: number;
		max: number;
		unit?: string;
		color: string;
	};

	const stats = $derived<Stat[]>([
		{
			Icon: Footprints,
			label: 'Pas',
			value: steps,
			max: maxSteps,
			color: '#ef4444'
		},
		{
			Icon: Flame,
			label: 'Calories',
			value: calories,
			max: maxCalories,
			unit: 'kcal',
			color: '#a3e635'
		},
		{
			Icon: MapPin,
			label: 'Distance',
			value: distance,
			max: maxDistance,
			unit: 'km',
			color: '#22d3ee'
		}
	]);

	const rings = [
		{ key: 'steps', value: 400, maxValue: 1000, color: '#ef4444' },
		{ key: 'calories', value: 20, maxValue: 30, color: '#a3e635' },
		{ key: 'distance', value: 10, maxValue: 12, color: '#22d3ee' }
	];
</script>

<section class="">
	<ArcChart
		key="key"
		value="value"
		series={rings.map((d) => {
			return {
				key: d.key,
				data: [d],
				maxValue: d.maxValue,
				color: d.color
			};
		})}
		outerRadius={-25}
		innerRadius={-20}
		cornerRadius={10}
		labels={{
			placement: 'middle',
			startOffset: '0%',
			value: 'key',
			class: 'fill-black pointer-events-none text-xs'
		}}
		height={180}
		class="w-full mb-6"
	/>

	<div class="w-full flex items-center justify-center gap-6">
		{#each stats as stat}
			<div
				class="badge badge-md rounded-xl flex items-center gap-1 text-white border"
				style="background-color: {stat.color}"
				aria-label={`${stat.label}: ${stat.value} / ${stat.max}${stat.unit ?? ''}`}
			>
				<stat.Icon class="size-4 sm:size-5 text-white" />
				<div class="text-base font-semibold text-white">
					{stat.value.toLocaleString()}
				</div>
				<div class="text-[10px] text-white/80">
					{stat.max.toLocaleString()}{stat.unit ? ` ${stat.unit}` : ''}
				</div>
			</div>
		{/each}
	</div>
</section>
