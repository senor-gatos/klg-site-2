<script lang="ts">
	import Rocket from '@lucide/svelte/icons/rocket';
	import BriefcaseBusiness from '@lucide/svelte/icons/briefcase-business';
	import Plane from '@lucide/svelte/icons/plane';
	import Award from '@lucide/svelte/icons/award';
	import Laptop from '@lucide/svelte/icons/laptop';
	import IdCard from '@lucide/svelte/icons/id-card';
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import GitMerge from '@lucide/svelte/icons/git-merge';
	import Users from '@lucide/svelte/icons/users';
	import Landmark from '@lucide/svelte/icons/landmark';
	import Shield from '@lucide/svelte/icons/shield';
	import Scale from '@lucide/svelte/icons/scale';

	/** Icon names used in content/<lang>/practice-areas/*.md (`icon:`). */
	const icons = {
		rocket: Rocket,
		'briefcase-business': BriefcaseBusiness,
		plane: Plane,
		award: Award,
		laptop: Laptop,
		'id-card': IdCard,
		'trending-up': TrendingUp,
		'git-merge': GitMerge,
		users: Users,
		landmark: Landmark,
		shield: Shield
	};

	let { name, size = 22 }: { name: string; size?: number } = $props();
	const Icon = $derived(icons[name as keyof typeof icons] ?? Scale);
</script>

<Icon {size} strokeWidth={1.6} aria-hidden="true" />
