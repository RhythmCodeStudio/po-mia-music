"use client";
// import from react
import { Fragment, useState, useEffect } from "react";
// import from next
import Link from "next/link";
// import from headless ui
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
// import clsx
import { clsx } from "clsx";
// import components
import PushNotificationSubscriptionManager from "./push-notification-subscription-manager";
// import MailingListSignupModal from "./mailinglist-signup-modal";
import Button from "./button";
import SignOutButton from "./sign-out-button";
// import from react icons
import { FiXCircle } from "react-icons/fi";
// import from pwa-installer
import { takeInstallPrompt } from "@/utils/pwa-install";

interface MorePopoverProps {
  anchor?:
    | "top"
    | "right"
    | "bottom"
    | "left"
    | "top start"
    | "top end"
    | "bottom start"
    | "bottom end"
    | "right start"
    | "right end"
    | "left start"
    | "left end";
  onAnyAction?: () => void;
  isListItem?: boolean;
  isAuthenticated?: boolean;
}

export default function MorePopover({
  anchor = "bottom end",
  onAnyAction,
  isListItem,
  isAuthenticated,
}: MorePopoverProps) {
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIosModalOpen, setIsIosModalOpen] = useState(false);

  useEffect(() => {
    setIsIOS(
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    );
    setIsStandalone(window.matchMedia("(display-mode: standalone)").matches);

    function handleAppInstalled() {
      setIsStandalone(true);
    }

    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  // if (isStandalone) {
  //   return null;
  // }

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

  const Wrapper = isListItem ? "li" : Fragment;

  return (
    <Wrapper>
      <Popover>
        <PopoverButton
          className={clsx(
            "flex items-center justify-center font-semibold text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-2 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
          )}>
          <span
            aria-label="More options"
            className="text-shadow-black-background-black lg:text-xl mb-0 lg:-mb-1">
            more
          </span>
        </PopoverButton>
        <PopoverPanel
          transition
          anchor={anchor}
          className="divide-y divide-white/5 rounded-4xl bg-black/80 text-sm/6 transition duration-200 ease-in-out [--anchor-gap:--spacing(5)] data-closed:-translate-y-1 data-closed:opacity-0 z-50 border-2 border-border-default shadow-white shadow-lg mt-2 w-64">
          {({ close }) => (
            <>
              {!isStandalone && (
                <div className="flex items-center justify-center my-6 px-4">
                  <button
                    onClick={async () => {
                      await handleInstallClick();
                      // close();
                      // if (onAnyAction) onAnyAction();
                    }}
                    className="rainbow-gradient p-1 rounded-full border-2 border-border-default shadow-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#174054] cursor-pointer w-full max-w-xs transform transition-transform duration-200 active:scale-95 text-shadow-black-background-black font-medium tracking-wider">
                    install app
                  </button>
                </div>
              )}
              <div className="flex items-center justify-center my-6 w-full px-4">
                <PushNotificationSubscriptionManager renderedAs="button" />
              </div>
              <div className="flex items-center justify-center my-6 w-full px-4">
                <Link
                  href="/mailing-list?mode=sign-up"
                  onClick={() => {
                    close();
                    if (onAnyAction) onAnyAction(); // <-- close mobile menu if provided
                  }}
                  className="rainbow-gradient p-1 rounded-full  border-2 border-border-default shadow-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#174054] cursor-pointer w-full max-w-xs transform transition-transform duration-200 active:scale-95 text-shadow-black-background-black text-center font-medium tracking-wider">
                  sign up for mailing list
                </Link>
              </div>
              {isAuthenticated && (
                <div className="flex items-center justify-center my-6 w-full px-4">
                  <SignOutButton />
                </div>
              )}
             
              {/* <div className="flex items-center justify-center my-6 px-4">
                <Link
                  href="/mailing-list?mode=remove"
                  onClick={() => {
                    close();
                    if (onAnyAction) onAnyAction(); // <-- close mobile menu if provided
                  }}
                  className="rainbow-gradient p-1 rounded-full  border-2 border-border-default shadow-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#174054] cursor-pointer w-full max-w-xs transform transition-transform transition-shadow duration-200 active:scale-95 text-shadow-black-background-black text-center font-semibold">
                  Unsubscribe from Mailing List
                </Link>
              </div> */}
            </>
          )}
        </PopoverPanel>
      </Popover>
      {isIosModalOpen && (
        <div
          className="fixed inset-0 rainbow-gradient flex items-center justify-center z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-dialog-title">
          <div className="p-6 w-11/12 max-w-md relative z-50">
            <Button
              title="Close"
              onClick={() => setIsIosModalOpen(false)}
              className="absolute top-9 right-9 text-white hover:text-neutral-200 transition-transform ease-in-out duration-400"
              icon={<FiXCircle size={26} />}
            />
            <div className="text-white text-center">
              <h2 className="text-xl font-semibold mb-4">install po's app</h2>
              <p className="mb-4">
                To install the app on your iOS device, tap the "Share" button in Safari (the square with an arrow pointing up), then select "Add to Home Screen".
              </p>
              <p className="mb-4">
                This will add Po's app to your home screen for easy access.
              </p>
              <p className="italic">
                If your browser doesn&apos;t offer Add to Home Screen, open this page in Safari and try again.
              </p>
            </div>
          </div>
        </div>
      )}
    </Wrapper>
  );
}
