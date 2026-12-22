import { getContext, setContext } from 'svelte';

const key = Symbol('image-gallery');

/**
 * The images of one post. EImg components register themselves, and the list is put
 * into document order when the modal opens so it matches how the post reads.
 */
export class Gallery {
	#registered = new Set();
	list = $state.raw([]);
	index = $state(-1);
	// 1 after moving forward, -1 after moving back, 0 when opened: drives the slide direction
	direction = 0;

	isOpen = $derived(this.index >= 0);
	current = $derived(this.list[this.index]);

	register(item) {
		this.#registered.add(item);
		return () => {
			this.#registered.delete(item);
			if (this.index >= 0 && this.list[this.index] === item) this.close();
		};
	}

	open(item) {
		const before = Node.DOCUMENT_POSITION_FOLLOWING;
		this.list = [...this.#registered].sort((a, b) =>
			a.el.compareDocumentPosition(b.el) & before ? -1 : 1
		);
		this.direction = 0;
		this.index = this.list.indexOf(item);
	}

	close() {
		this.index = -1;
	}

	next() {
		if (!this.list.length) return;
		this.direction = 1;
		this.index = (this.index + 1) % this.list.length;
	}

	prev() {
		if (!this.list.length) return;
		this.direction = -1;
		this.index = (this.index - 1 + this.list.length) % this.list.length;
	}
}

export const setGallery = () => setContext(key, new Gallery());
export const getGallery = () => getContext(key);
