window.deferredPWAInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  window.deferredPWAInstallPrompt = event;
  window.dispatchEvent(new Event("pwa-install-changed"));
});

window.addEventListener("appinstalled", () => {
  window.deferredPWAInstallPrompt = null;
  window.dispatchEvent(new Event("pwa-install-changed"));
});