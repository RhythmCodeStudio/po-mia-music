"use client";
import { useCallback, useEffect, useRef } from "react";
import { ToastContainer, toast, Slide } from "react-toastify";
import ToastContent from "./toast-content";
import { usePushNotification } from "../context/push-notification-context-provider";
import { useDismissedToasts } from "../context/dismissed-toasts-context-provider";
import { useInstallContext } from "@/context/install-context-provider";

interface ToasterProps {
  toastId: string;
  message?: string;
  component?: React.ReactNode;
  kind?: "install" | "subscription";
}

const toastMessage = (
  toastId: string,
  kind: "install" | "subscription",
  message?: string,
  component?: React.ReactNode,
  onDismiss?: () => void,
) => {
  let openedAt = 0;
  toast(<ToastContent message={message} component={component} />, {
    toastId: toastId,
    position: "bottom-center",
    autoClose: 8000,
    // autoClose: kind === "subscription" ? 15000 : 7000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    closeButton: false,
    progress: undefined,
    transition: Slide,
    onOpen: () => {
      openedAt = performance.now();
      console.log("Toast opened", toastId);
    },
    onClose: (reason) => {
      console.log("Toast closed", toastId, {
        elapsedMs: performance.now() - openedAt,
        reason,
      });
      onDismiss?.();
    },
    style: {
      borderRadius: "1rem 1rem 1rem 1rem",
      background:
        "linear-gradient(135deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #8b00ff, #ff0000)",
      color: "#fff",
      boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
      fontSize: "1rem",
      minWidth: "260px",
      maxWidth: "90vw",
      padding: "1rem",
      border: "2px solid rgba(255, 255, 255, 0.3)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    },
  });
};

export default function Toaster({
  toastId,
  message,
  component,
  kind = "subscription",
}: ToasterProps) {
  const { isSubscribed } = usePushNotification();
  const { dismissedToasts, addDismissedToast } = useDismissedToasts();
  const { canInstall } = useInstallContext();

  const eligible = kind === "install" ? canInstall : isSubscribed === false;

  const shownRef = useRef(false);
  const interactedRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const maybeShowToast = useCallback(() => {
    if (shownRef.current) return;
    if (!interactedRef.current) return;
    if (!eligible) return;
    if (dismissedToasts.has(toastId)) return;

    shownRef.current = true;
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      toastMessage(toastId, kind, message, component, () =>
        addDismissedToast(toastId),
      );
    }, 1500);
  }, [
    eligible,
    dismissedToasts,
    toastId,
    kind,
    message,
    component,
    addDismissedToast,
  ]);

  useEffect(() => {
    if (!eligible) return;

    const onFirstInteraction = () => {
      if (interactedRef.current) return;
      interactedRef.current = true;
      maybeShowToast();

      // Remove all listeners after first trigger
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("wheel", onFirstInteraction);
      window.removeEventListener("touchstart", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };

    window.addEventListener("pointerdown", onFirstInteraction, {
      passive: true,
    });
    window.addEventListener("wheel", onFirstInteraction, { passive: true });
    window.addEventListener("touchstart", onFirstInteraction, {
      passive: true,
    });
    window.addEventListener("keydown", onFirstInteraction);

    return () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("wheel", onFirstInteraction);
      window.removeEventListener("touchstart", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };
  }, [eligible, maybeShowToast]);

  useEffect(() => {
    maybeShowToast();
  }, [maybeShowToast]);

  useEffect(() => {
    if (!eligible && timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
      shownRef.current = false;
    }
  }, [eligible]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
        shownRef.current = false;
      }
    };
  }, []);

  return (
    <ToastContainer
      className={"relative"}
      closeButton={false}
      newestOnTop
      limit={1}
      toastStyle={{
        transition: "all 0.6s cubic-bezier(.4,0,.2,1)",
      }}
    />
  );
}
