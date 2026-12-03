# Composables and helpers

Non-component exports, verbatim from the vue-ecosphere source. Import them with `import { … } from "vue-ecosphere";`.

## useConfirm

Source: `src/lib/components/feedback/useConfirm.ts`

````ts
import { shallowReactive } from "vue";
import type { EcoConfirm, EcoConfirmOptions } from "./types";

/** One queued question. Internal: the host reads it, callers only see the promise. */
export interface ConfirmRequest extends EcoConfirmOptions {
	id: number;
	resolve: (ok: boolean) => void;
}

/* One shared queue for the app; the first mounted `EcoConfirmHost` shows its head. */
export const confirmQueue = shallowReactive<ConfirmRequest[]>([]);
/* Mounted hosts in mount order. Only the first renders, so a second host never doubles a dialog. */
export const confirmHosts = shallowReactive<symbol[]>([]);
let seq = 0;
let warned = false;

/** Resolve a request and take it off the queue (host only). */
export function settleConfirm(req: ConfirmRequest, ok: boolean): void {
	const i = confirmQueue.indexOf(req);
	if (i >= 0) confirmQueue.splice(i, 1);
	req.resolve(ok);
}

export function addConfirmHost(id: symbol): void {
	confirmHosts.push(id);
}

/** When the last host goes, nothing can answer what is still queued: those resolve `false`. */
export function removeConfirmHost(id: symbol): void {
	const i = confirmHosts.indexOf(id);
	if (i >= 0) confirmHosts.splice(i, 1);
	if (!confirmHosts.length)
		for (const req of confirmQueue.splice(0)) req.resolve(false);
}

const confirm: EcoConfirm = (options) => {
	// On the server there is no one to ask.
	if (typeof document === "undefined") return Promise.resolve(false);
	if (!confirmHosts.length) {
		if (!warned) {
			warned = true;
			console.error(
				"[vue-ecosphere] useConfirm() has nowhere to show its dialog. Mount <EcoConfirmHost /> once near the app root.",
			);
		}
		return Promise.resolve(false);
	}
	return new Promise<boolean>((resolve) => {
		confirmQueue.push({ ...options, id: ++seq, resolve });
	});
};

/**
 * Ask for a confirmation from anywhere; mount one `<EcoConfirmHost />` near the app root to show it.
 * Questions queue and show one at a time.
 *
 * ```ts
 * const confirm = useConfirm();
 * const ok = await confirm({
 *   title: "Delete this report?",
 *   text: "It disappears for everyone. This cannot be undone.",
 *   confirmLabel: "Delete report",
 *   cancelLabel: "Keep it",
 *   danger: true,
 *   onConfirm: () => api.deleteReport(id), // commit shows loading; throw to keep the dialog open
 * });
 * ```
 *
 * Resolves `true` once confirmed (after `onConfirm` succeeds), `false` on Cancel, ×, Escape or the
 * scrim. Without a mounted host it logs one console error and resolves `false`; on the server it
 * resolves `false`.
 */
export function useConfirm(): EcoConfirm {
	return confirm;
}
````

## useEcoId

Source: `src/lib/composables/useEcoId.ts`

```ts
import { useId } from "vue";

/** Stable, SSR-safe id for label/for, aria-controls and SVG gradient ids. */
export function useEcoId(prefix = "eco"): string {
	return `${prefix}-${useId()}`;
}
```

## useToast

Source: `src/lib/components/feedback/useToast.ts`

````ts
import { readonly, shallowReactive } from "vue";
import type { EcoToastItem, EcoToastOptions } from "./types";
import { STATE_MS } from "./overlay";

/** Default auto-dismiss delay in ms. */
export const TOAST_DURATION = 6000;

/* One shared queue for the app; `EcoToaster` renders it. */
const queue = shallowReactive<EcoToastItem[]>([]);
const timers = new Map<number, ReturnType<typeof setTimeout>>();
let seq = 0;

function remove(id: number) {
	const i = queue.findIndex((t) => t.id === id);
	if (i >= 0) queue.splice(i, 1);
}

function dismiss(id: number) {
	clearTimeout(timers.get(id));
	timers.delete(id);
	const i = queue.findIndex((t) => t.id === id);
	if (i < 0 || queue[i].leaving) return;
	queue.splice(i, 1, { ...queue[i], leaving: true });
	setTimeout(() => remove(id), STATE_MS);
}

function push(options: EcoToastOptions): number {
	const id = ++seq;
	queue.push({
		dismissible: true,
		tone: "accent",
		...options,
		id,
		leaving: false,
	});
	const ms = options.duration ?? TOAST_DURATION;
	if (ms > 0)
		timers.set(
			id,
			setTimeout(() => dismiss(id), ms),
		);
	return id;
}

function clear() {
	for (const t of [...queue]) dismiss(t.id);
}

type Shortcut = (
	title: string,
	options?: Omit<EcoToastOptions, "title" | "tone">,
) => number;
const tone =
	(t: EcoToastOptions["tone"]): Shortcut =>
	(title, options) =>
		push({ ...options, title, tone: t });

/**
 * Push toasts from anywhere; mount one `<EcoToaster />` near the app root to show them.
 *
 * ```ts
 * const toast = useToast();
 * toast.success("Destination added", { description: "Primary cluster is receiving traffic." });
 * ```
 */
export function useToast() {
	return {
		/** The live queue, oldest first. */
		toasts: readonly(queue) as readonly Readonly<EcoToastItem>[],
		push,
		dismiss,
		clear,
		success: tone("success"),
		warning: tone("warning"),
		danger: tone("danger"),
		info: tone("info"),
		/** The accent rule, for progress that is neither good nor bad news. */
		accent: tone("accent"),
	};
}
````
