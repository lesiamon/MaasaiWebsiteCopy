export function registerSW() {
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("/sw.js", { scope: "/" });

      reg.addEventListener("updatefound", () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener("statechange", () => {
          if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
            // New content is available — you could surface a "refresh" toast here
            console.info("[SW] New content available. Refresh to update.");
          }
        });
      });
    } catch (err) {
      console.warn("[SW] Registration failed:", err);
    }
  });
}
