import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { ADMIN_COOKIE, isValidSessionToken } from "./session";

/**
 * Call at the start of every admin data read and every admin server action.
 * src/proxy.ts also guards /admin, but server actions are separate entry
 * points, so each one checks again here.
 */
export async function requireAdmin(): Promise<void> {
  await connection(); // checked at request time, never prerendered
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!(await isValidSessionToken(token))) redirect("/admin/login");
}
