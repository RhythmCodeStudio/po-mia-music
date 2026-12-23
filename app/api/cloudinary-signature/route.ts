import { NextResponse } from "next/server";
import { auth } from "@/auth/server";
import { getAdminAccess } from "@/auth/admin";
import { cloudinary } from "@/config/cloudinary-server";

const eventFolder = "pomiamusic.com/calendar-events";

export async function POST(request: Request) {
  const access = await getAdminAccess();

  if (access === "unauthenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (access === "forbidden") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { paramsToSign } = await request.json();

  if (
    !paramsToSign ||
    typeof paramsToSign !== "object" ||
    (paramsToSign.folder && paramsToSign.folder !== eventFolder)
  ) {
    return NextResponse.json(
      { error: "Invalid upload parameters" },
      { status: 400 },
    );
  }

  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET!,
  );

  return NextResponse.json({ signature });
}
