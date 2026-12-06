"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { takeInstallPrompt } from "@/utils/pwa-install";
import Button from "./button";

export default function InstallAppButton() {
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [promptAvailable, setPromptAvailable] = useState(false);
  const [isIosModalOpen, setIsIosModalOpen] = useState(false);

  useEffect(() => {
    setIsIOS(
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    );
    setIsStandalone(window.matchMedia("(display-mode: standalone)").matches);

    const syncPrompt = () => {
      setPromptAvailable(Boolean(window.deferredPWAInstallPrompt));
    };
    const handleInstalled = () => setIsStandalone(true);

    syncPrompt();
    window.addEventListener("pwa-install-changed", syncPrompt);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("pwa-install-changed", syncPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  async function handleInstallClick() {
    if (isIOS) {
      setIsIosModalOpen(true);
      return;
    }

    const prompt = takeInstallPrompt();
    if (!prompt) {
      alert("The install prompt is not currently available.");
      return;
    }

    try {
      await prompt.prompt();
    } catch (error) {
      console.error("Could not open the install prompt:", error);
      alert("Could not open the install prompt. Please try again later.");
    }
  }

  return (
    <>
      {!isStandalone && (
        <Button
          onClick={handleInstallClick}
          disabled={!isIOS && !promptAvailable}
          className="flex items-center justify-center font-semibold text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-2 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg"
          label="install app"
        />
      )}

      <Dialog
        open={isIosModalOpen}
        onClose={() => setIsIosModalOpen(false)}
        className="relative z-9999">
        <div className="fixed inset-0 rainbow-gradient flex items-center justify-center">
          <DialogPanel className="p-6 w-11/12 max-w-md text-center text-white">
            <DialogTitle className="text-xl font-semibold mb-4">
              Install Po&apos;s App
            </DialogTitle>
            <p className="mb-4">
              Tap the Share button, then select Add to Home Screen.
            </p>
            <Button
              label="close"
              onClick={() => setIsIosModalOpen(false)}
              className="mx-auto px-4 py-2 border-2 border-white"
            />
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
