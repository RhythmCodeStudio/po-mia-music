import { NextResponse } from "next/server";
import { saveSubscriptionToDB } from "@/lib/notification-subscriptions-db";

export async function POST(req: Request) {
  const sub = await req.json();

  try {
    await saveSubscriptionToDB(sub);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save push subscription:", error);

    return NextResponse.json(
      { error: "Failed to save push subscription" },
      { status: 500 },
    );
  }
}