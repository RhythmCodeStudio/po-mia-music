"use client";
import React, {
  createContext,
  useContext,
  // useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import {
  takeInstallPrompt,
  type InstallPromptEvent,
} from "@/utils/pwa-install";

type InstallChoice = {
  outcome: "accepted" | "dismissed";
  platform: string;
};

// interface BeforeInstallPromptEvent extends Event {
//   prompt: () => Promise<void>;
//   userChoice: Promise<InstallChoice>;
// }

interface InstallContextType {
  isIOS: boolean;
  isStandalone: boolean;
  canInstall: boolean;
  deferredPrompt: InstallPromptEvent | null;
  promptInstall: () => Promise<InstallChoice | null>;
}

const InstallContext = createContext<InstallContextType | undefined>(undefined);

export function InstallContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<InstallPromptEvent | null>(null);

  useLayoutEffect(() => {
    const ios =
      /iPad|iPhone|iPod/.test(navigator.userAgent) &&
      !(window as Window & { MSStream?: unknown }).MSStream;

    const media = window.matchMedia("(display-mode: standalone)");
    setIsIOS(ios);
    setIsStandalone(media.matches);

    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      setIsStandalone(e.matches);
    };

    const handleAppInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
    };

    const syncPrompt = () => {
      setDeferredPrompt(window.deferredPWAInstallPrompt);
    };

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      window.deferredPWAInstallPrompt = event as InstallPromptEvent;
      window.dispatchEvent(new Event("pwa-install-changed"));
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    syncPrompt();
    window.addEventListener("pwa-install-changed", syncPrompt);

    media.addEventListener("change", handleDisplayModeChange);
    window.addEventListener("appinstalled", handleAppInstalled);
    // window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      media.removeEventListener("change", handleDisplayModeChange);
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("pwa-install-changed", syncPrompt);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const promptInstall = async (): Promise<InstallChoice | null> => {
    const prompt = takeInstallPrompt();
    if (!prompt) return null;

    await prompt.prompt();
    return prompt.userChoice;
  };

  const value = useMemo<InstallContextType>(
    () => ({
      isIOS,
      isStandalone,
      canInstall: !!deferredPrompt,
      deferredPrompt,
      promptInstall,
    }),
    [isIOS, isStandalone, deferredPrompt],
  );

  return (
    <InstallContext.Provider value={value}>{children}</InstallContext.Provider>
  );
}

export function useInstallContext() {
  const context = useContext(InstallContext);
  if (!context) {
    throw new Error(
      "useInstallContext must be used within an InstallContextProvider",
    );
  }
  return context;
}
