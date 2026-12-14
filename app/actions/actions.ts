"use server";

import webpush from "web-push";
import type { PushSubscription } from "web-push";
// import { getSubscriptions, saveSubscription, removeSubscription } from "@/lib/push-notification-subscriptions";
import {
  getSubscriptionsFromDB,
  removeSubscriptionFromDB,
} from "@/lib/notification-subscriptions-db";

webpush.setVapidDetails(
  "mailto:pomiamusic@gmail.com",
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!,
);

// let subscription: PushSubscription | null = null
// let subscriptions: PushSubscription[] = [];

// save for potential server-side subscription management
// export async function subscribeUserServerSide(endpoint: string) {
//   saveSubscription(endpoint);
//   return { success: true };
// }
// save for potential server-side subscription management
// export async function unsubscribeUserServerSide(endpoint: string) {
//   removeSubscription(endpoint);
//   return { success: true };
// }

export async function sendNotification(message: string, url?: string) {
  // const subscriptions = getSubscriptions();
  const subscriptions = await getSubscriptionsFromDB();
  if (subscriptions.length === 0) {
    return {
      success: false,
      sent: 0,
      failed: 0,
      error: "No subscriptions available",
    };
  }

  try {
    const results = await Promise.allSettled(
      subscriptions.map(async (row) => {
        // Convert Row to PushSubscription
        const keys: unknown =
          typeof row.keys === "string" ? JSON.parse(row.keys) : row.keys;

        if (
          typeof keys !== "object" ||
          keys === null ||
          !("auth" in keys) ||
          typeof keys.auth !== "string" ||
          keys.auth.length === 0 ||
          !("p256dh" in keys) ||
          typeof keys.p256dh !== "string" ||
          keys.p256dh.length === 0
        ) {
          throw new Error("Stored push subscription has invalid keys");
        }

        const subscription: PushSubscription = {
          endpoint: row.endpoint,
          keys: {
            auth: keys.auth,
            p256dh: keys.p256dh,
          },
        };
        try {
          return await webpush.sendNotification(
            subscription,
            JSON.stringify({
              title: "notification from po mia",
              body: message,
              icon: "/icons/web-app-manifest-192x192.png",
              data: {
                url: url || "https://pomiamusic.com/",
              },
            }),
          );
        } catch (error) {
          if (
            error instanceof Error &&
            "statusCode" in error &&
            (error.statusCode === 404 || error.statusCode === 410)
          ) {
            await removeSubscriptionFromDB(subscription.endpoint);
          }

          throw error;
        }
      }),
    );
    let sent = 0;
    let failed = 0;

    for (const result of results) {
      if (result.status === "fulfilled") {
        sent++;
      } else {
        failed++;
        console.error(
          "Push delivery failed:",
          result.reason instanceof Error
            ? result.reason.message
            : "Unknown delivery error",
        );
      }
    }

    return {
      success: failed === 0,
      sent,
      failed,
    };
  } catch (error) {
    console.error("Error sending push notification:", error);
    return {
      success: false,
      sent: 0,
      failed: subscriptions.length,
      error: "Failed to send notification",
    };
  }
}
