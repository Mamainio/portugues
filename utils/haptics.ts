/** A light buzz on press. Safari on iPhone does not support this, so there it silently does nothing. */
export function buzz(pattern: number | number[] = 10) {
  try { navigator.vibrate?.(pattern); } catch { /* optional */ }
}
