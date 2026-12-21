export interface InstallPromptEvent extends Event {
  prompt(): Promise<unknown>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
}

declare global {
  interface Window {
    deferredPWAInstallPrompt: InstallPromptEvent | null;
  }
}

export function takeInstallPrompt(): InstallPromptEvent | null {
  const prompt = window.deferredPWAInstallPrompt;
  window.deferredPWAInstallPrompt = null;
  window.dispatchEvent(new Event("pwa-install-changed"));
  return prompt;
}