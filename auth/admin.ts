import "server-only";
import { neon } from "@neondatabase/serverless";
import { auth } from "@/auth/server";

const sql = neon(process.env.DATABASE_URL!);

export async function getAdminAccess() {
  const { data: session, error } = await auth.getSession();

  if (error) {
    console.error("Could not verify session:", error);
    throw new Error("Could not verify session");
  }

  if (!session?.user?.id) {
    return "unauthenticated" as const;
  }

  const admins = await sql`
    SELECT 1 FROM public.admin_users
    WHERE user_id = ${session.user.id}
    LIMIT 1
  `;

  return admins.length > 0 ? "admin" as const : "forbidden" as const;
}

export async function requireAdmin() {
  if ((await getAdminAccess()) !== "admin") {
    throw new Error("Unauthorized");
  }
}