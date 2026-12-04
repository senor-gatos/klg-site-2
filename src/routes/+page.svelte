<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { homeSchema } from '$lib/seo';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { attorneys, homepagePracticeAreas, testimonials, posts } from '$lib/content';
	import Hero from '$lib/components/Hero.svelte';
	import Attorneys from '$lib/components/Attorneys.svelte';
	import PracticeAreas from '$lib/components/PracticeAreas.svelte';
	import ValueColumns from '$lib/components/ValueColumns.svelte';
	import ProcessSteps from '$lib/components/ProcessSteps.svelte';
	import ClientStories from '$lib/components/ClientStories.svelte';
	import Updates from '$lib/components/Updates.svelte';
	import CtaBand from '$lib/components/CtaBand.svelte';

	const locale = getLocale();
</script>

<Seo description={m.meta_home_description()} schema={homeSchema(locale, attorneys(locale))} />

<!-- Section order: PLAN.md, Page structure > Homepage (header and footer are in the layout). -->
<Hero />
<Attorneys attorneys={attorneys(locale)} />
<PracticeAreas areas={homepagePracticeAreas(locale)} />
<ValueColumns />
<ProcessSteps />
<ClientStories testimonials={testimonials(locale)} />
<Updates posts={posts(locale)} />
<CtaBand />
