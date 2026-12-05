<script lang="ts">
	import { onMount } from 'svelte';
	import { createElement } from 'react';
	import { createRoot } from 'react-dom/client';
	import App from '../lib/legacy/App';
	import '../lib/legacy/index.css';

	let host = $state<HTMLDivElement>();

	onMount(() => {
		if (!host) return;
		const root = createRoot(host);
		root.render(createElement(App));
		return () => root.unmount();
	});
</script>

<svelte:head>
	<title>Alif Fahri Octavianto — Fullstack & AI Engineer • Cyber Security</title>
	<meta
		name="description"
		content="Portfolio of Alif Fahri Octavianto, a fullstack developer building web apps, backend systems, and AI tools with security in mind."
	/>
</svelte:head>

<div bind:this={host}></div>
