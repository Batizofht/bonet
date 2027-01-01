/**
 * Runs work that can wait until the page has loaded and the phone has a free
 * moment. Returns a function that cancels it.
 */
export function whenIdle(run: () => void, timeout = 3000): () => void {
  let cancelled = false;
  const go = () => {
    if (cancelled) return;
    const guarded = () => {
      if (!cancelled) run();
    };
    // Safari has no requestIdleCallback
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(guarded, { timeout });
    else setTimeout(guarded, 300);
  };
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", go);
  };
}
