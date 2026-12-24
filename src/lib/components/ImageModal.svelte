<script>
	import { fade, fly, scale } from 'svelte/transition';

	let { gallery } = $props();

	const reduceMotion =
		typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
	const ms = (duration) => (reduceMotion ? 0 : duration);
	const slideDistance = 110;

	/** @type {HTMLDialogElement | undefined} */
	let dialog = $state();
	let previewVisible = $state(false);
	let previousButton = $state();
	let nextButton = $state();
	/** @type {{ x: number, y: number, pointerId: number } | undefined} */
	let touchStart;
	let swipeHandled = false;

	let count = $derived(gallery.list.length);

	// The gallery opens the modal; closing runs the outro first, then closes the dialog
	$effect(() => {
		if (!dialog) return;
		if (gallery.isOpen && !dialog.open) {
			previewVisible = true;
			dialog.showModal();
		}
	});

	$effect(() => {
		if (!previewVisible) return;
		const overflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		return () => (document.body.style.overflow = overflow);
	});

	function changeImage(direction) {
		if (direction === 1) gallery.next();
		else gallery.prev();
	}

	/** @param {PointerEvent} event */
	function handlePointerDown(event) {
		swipeHandled = false;
		touchStart =
			event.pointerType === 'touch' && count > 1
				? { x: event.clientX, y: event.clientY, pointerId: event.pointerId }
				: undefined;
	}

	/** @param {PointerEvent} event */
	function handlePointerUp(event) {
		if (!touchStart || event.pointerId !== touchStart.pointerId) return;

		const deltaX = event.clientX - touchStart.x;
		const deltaY = event.clientY - touchStart.y;
		touchStart = undefined;

		if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

		swipeHandled = true;
		changeImage(deltaX < 0 ? 1 : -1);
	}

	/** @param {KeyboardEvent} event */
	function handleKeydown(event) {
		if (!previewVisible || count <= 1 || event.altKey || event.ctrlKey || event.metaKey) return;

		if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			const direction = event.key === 'ArrowLeft' ? -1 : 1;
			(direction === -1 ? previousButton : nextButton)?.focus({ preventScroll: true });
			changeImage(direction);
		}
	}
</script>

<dialog
	bind:this={dialog}
	onkeydown={handleKeydown}
	onclose={() => {
		previewVisible = false;
		gallery.close();
	}}
	oncancel={(event) => {
		event.preventDefault();
		previewVisible = false;
	}}
	aria-label="Enlarged photograph"
>
	{#if previewVisible && gallery.current}
		<div class="controls" transition:fade={{ duration: ms(600) }}>
			<button class="close" aria-label="Close photograph" onclick={() => (previewVisible = false)}>
				×
			</button>
			{#if count > 1}
				<button
					class="arrow previous"
					bind:this={previousButton}
					aria-label="Previous photograph"
					onclick={() => changeImage(-1)}
				>
					‹
				</button>
				<button
					class="arrow next"
					bind:this={nextButton}
					aria-label="Next photograph"
					onclick={() => changeImage(1)}
				>
					›
				</button>
			{/if}
		</div>
		<div
			class="preview-container"
			style:--max-image-width="{(80 * gallery.current.image.img.w) /
				gallery.current.image.img.h}dvh"
			onoutroend={() => dialog?.close()}
			transition:scale={{ start: 0.8, duration: ms(600) }}
		>
			<div
				class="preview-stack"
				style:aspect-ratio="{gallery.current.image.img.w} / {gallery.current.image.img.h}"
			>
				{#each gallery.list as item, index}
					{#if gallery.index === index}
						<button
							class="preview"
							aria-label="Close photograph"
							onpointerdown={handlePointerDown}
							onpointerup={handlePointerUp}
							onpointercancel={() => (touchStart = undefined)}
							onclick={() => {
								if (swipeHandled) {
									swipeHandled = false;
									return;
								}
								previewVisible = false;
							}}
							in:fly={{
								x: `${gallery.direction * slideDistance}%`,
								opacity: 1,
								duration: ms(1000)
							}}
							out:fly={{
								x: `${-gallery.direction * slideDistance}%`,
								opacity: 1,
								duration: ms(1000)
							}}
						>
							<enhanced:img src={item.image} sizes="90vw" alt={item.alt} />
						</button>
					{/if}
				{/each}
			</div>
			<div class="image-count" aria-live="polite" aria-atomic="true">
				{#if gallery.current.caption}
					<p class="caption">{@html gallery.current.caption}</p>
				{/if}
				<span>({gallery.index + 1}/{count})</span>
			</div>
		</div>
	{/if}
</dialog>

<style>
	dialog {
		width: 90vw;
		max-width: 90vw;
		padding: 0;
		border: 0;
		background: transparent;
		text-align: center;
		overflow: visible;
	}

	dialog::backdrop {
		background: black;
	}

	.controls {
		position: fixed;
		inset: 0;
		z-index: 1;
		pointer-events: none;
	}

	.close,
	.arrow {
		position: absolute;
		padding: 0.25em 0.5em;
		border: 0;
		background: #fff;
		color: #000;
		font-size: 1.5rem;
		line-height: 1;
		cursor: pointer;
		pointer-events: auto;
	}

	.close {
		top: 0.5em;
		right: 0.5em;
	}

	.arrow {
		top: 50%;
	}

	.previous {
		left: 0.5em;
		transform: translateY(-50%);
	}

	.next {
		right: 0.5em;
		transform: translateY(-50%);
	}

	.preview-container {
		position: relative;
		display: inline-block;
		width: min(90vw, var(--max-image-width));
		line-height: 0;
	}

	.preview-stack {
		display: grid;
		grid-template-rows: minmax(0, 1fr);
		overflow: hidden;
		touch-action: pan-y;
	}

	.image-count {
		margin-top: 0.5em;
		color: white;
		line-height: 1;
		font-family: Arial, Helvetica, sans-serif;
	}

	.caption {
		font-family: Arial, Helvetica, sans-serif;
		margin-block: 0 0.4em;
		line-height: 1.2;
	}

	.preview {
		grid-area: 1 / 1;
		align-self: center;
		width: 100%;
		height: 100%;
		min-height: 0;
		padding: 0;
		border: 0;
		background: transparent;
		cursor: zoom-out;
		touch-action: pan-y;

		enhanced\:img {
			display: block;
			width: 100%;
			height: 100%;
			object-fit: contain;
			filter: drop-shadow(0 0 0.5em grey);
		}
	}
</style>
