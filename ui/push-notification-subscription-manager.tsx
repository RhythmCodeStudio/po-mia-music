"use client";
import { useState, useEffect } from "react";
// import from react-icons
import { IoIosNotifications, IoIosNotificationsOff } from "react-icons/io";
// import from headlessui
// import { Description, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
// import from context
import { usePushNotification } from "../context/push-notification-context-provider";

async function subscribeUser(sub: PushSubscriptionJSON) {
  const response = await fetch("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sub),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to save push subscription (HTTP ${response.status})`,
    );
  }
}

async function unsubscribeUser(endpoint: string) {
  const response = await fetch("/api/unsubscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ endpoint }),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to remove push subscription (HTTP ${response.status})`,
    );
  }
}

// for generating keys
function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

interface PushNotificationSubscriptionManagerProps {
  renderedAs: "icon" | "button";
  buttonClassName?: string;
}
// Manage the browser's push subscription
export default function PushNotificationSubscriptionManager({
  renderedAs,
  buttonClassName,
}: PushNotificationSubscriptionManagerProps) {
  const { setIsSubscribed } = usePushNotification();
  const [isSupported, setIsSupported] = useState(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(
    null,
  );
  // const [message, setMessage] = useState("");
  // const [url, setUrl] = useState("");

  useEffect(() => {
    if ("serviceWorker" in navigator && "PushManager" in window) {
      setIsSupported(true);
      registerServiceWorker();
    }
  }, []);

  // Register service worker, then retrieve subscription if present
  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register("/sw.js", {
      scope: "/",
      updateViaCache: "none",
    });
    const sub = await registration.pushManager.getSubscription();
    setSubscription(sub);
  }

  async function subscribeToPush() {
    try {
      const registration = await navigator.serviceWorker.ready;
      const existing = await registration.pushManager.getSubscription();

      const sub =
        existing ??
        (await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(
            process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
          ),
        }));

      await subscribeUser(sub.toJSON());

      setSubscription(sub);
      setIsSubscribed(true);
    } catch (error) {
      console.error("Failed to enable push notifications:", error);
      alert("Could not enable push notifications. Please try again.");
    }
  }

  async function unsubscribeFromPush() {
  if (!subscription) return;

  try {
    await unsubscribeUser(subscription.endpoint);
    await subscription.unsubscribe();

    setSubscription(null);
    setIsSubscribed(false);
  } catch (error) {
    console.error("Failed to unsubscribe from notifications:", error);
    alert("Could not finish unsubscribing. Please try again.");
  }
}

  // async function sendTestNotification() {
  //   if (subscription) {
  //     await sendNotification(message, url);
  //     setMessage("");
  //     setUrl("");
  //   }
  // }

  if (!isSupported) {
    return <p>Push notifications are not supported in this browser.</p>;
  }

  return (
    <>
      {renderedAs === "icon" ? (
        subscription ? (
          <IoIosNotificationsOff
            className="cursor-pointer"
            size={24}
            title="Unsubscribe from push notifications"
            onClick={unsubscribeFromPush}
          />
        ) : (
          <IoIosNotifications
            className="cursor-pointer"
            size={24}
            title="Subscribe to push notifications"
            onClick={subscribeToPush}
          />
        )
      ) : subscription ? (
        <button
          onClick={unsubscribeFromPush}
          className={
            buttonClassName ||
            `cursor-pointer border-2 border-border-default p-1 px-4 rounded-full rainbow-gradient text-shadow-black-background-black w-full shadow-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#174054] transform transition-transform duration-200 active:scale-95`
          }>
          <span className=" font-medium tracking-wider z-50">
            unsubscribe from notifications
          </span>
        </button>
      ) : (
        <button
          onClick={subscribeToPush}
          className={
            buttonClassName ||
            `cursor-pointer border-2 border-border-default p-1 px-4 rounded-full rainbow-gradient text-shadow-black-background-black w-full shadow-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#174054] transform transition-transform duration-200 active:scale-95`
          }>
          <span className=" font-medium tracking-wider z-50">
            subscribe to notifications
          </span>
        </button>
      )}
    </>
  );
}
