/**
 * Lightweight runtime adjustments when Liner runs inside Capacitor iOS
 * instead of Electron.
 *
 * Notice we intentionally do NOT define `window.linerElectron.authSession`
 * here so `src/shared/api/auth-session.ts` uses its built-in localStorage
 * fallback cleanly.
 */
export function initIosRuntime(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const isCapacitorIos =
    Boolean(
      (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } })
        .Capacitor?.isNativePlatform?.(),
    ) || import.meta.env.MODE === "ios";

  if (!isCapacitorIos) return;

  document.documentElement.classList.add("liner-ios");
  document.body.classList.remove("p-1", "overflow-hidden");
  document.body.classList.add("overflow-auto");
}
