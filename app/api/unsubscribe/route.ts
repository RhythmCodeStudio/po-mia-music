import { NextResponse } from "next/server";
// import { removeSubscription } from "@/lib/push-notification-subscriptions";
import { removeSubscriptionFromDB } from "@/lib/notification-subscriptions-db";

export async function POST(req: Request) {
  const { endpoint } = await req.json();
  if (typeof endpoint !== "string" || endpoint.trim().length === 0) {
    return NextResponse.json(
      { error: "Missing or invalid endpoint" },
      { status: 400 },
    );
  }
  const deletedCount = await removeSubscriptionFromDB(endpoint);

  return NextResponse.json({
    success: true,
    deletedCount,
  });
}
